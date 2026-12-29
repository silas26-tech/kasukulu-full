package com.kasukulu.learning.data.auth

import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseAuthException
import com.google.firebase.auth.FirebaseAuthUserCollisionException
import com.google.firebase.auth.FirebaseUser
import kotlinx.coroutines.tasks.await

/**
 * Native equivalent of src/firebase.ts.
 * Uses the existing SMS-free synthetic-email identity; it never creates a replacement account.
 */
class PhonePinAuthRepository {
    private val auth: FirebaseAuth
        get() = FirebaseAuth.getInstance(FirebaseApp.getInstance("kasukulu"))

    val currentUser: FirebaseUser?
        get() = auth.currentUser

    suspend fun signIn(phoneInput: String, pin: String): FirebaseUser {
        val phone = normalizeZambianPhone(phoneInput)
            ?: throw PhonePinAuthError("Enter a valid Zambian mobile number, for example 0977 123 456.")
        if (!pin.matches(Regex("^\\d{6,8}$"))) {
            throw PhonePinAuthError("Enter the 6–8 digit PIN linked to this account.")
        }
        val email = phone.removePrefix("+") + "@phone.kasukulu.app"
        return try {
            auth.signInWithEmailAndPassword(email, pin).await().user
                ?: throw PhonePinAuthError("Sign-in did not return a learner account. Please try again.")
        } catch (error: PhonePinAuthError) {
            throw error
        } catch (error: FirebaseAuthException) {
            throw PhonePinAuthError(friendlyMessage(error.errorCode), error)
        } catch (error: Exception) {
            throw PhonePinAuthError("Could not reach Kasukulu. Check your internet connection and try again.", error)
        }
    }


    suspend fun signUp(phoneInput: String, pin: String, confirmPin: String): FirebaseUser {
        val phone = normalizeZambianPhone(phoneInput)
            ?: throw PhonePinAuthError("Enter a valid Zambian mobile number, for example 0977 123 456.")
        if (!isStrongNewPin(pin)) {
            throw PhonePinAuthError("Choose a 6-digit PIN that is not repeated or an easy counting sequence.")
        }
        if (pin != confirmPin) {
            throw PhonePinAuthError("The PINs do not match. Enter them again.")
        }
        val email = phone.removePrefix("+") + "@phone.kasukulu.app"
        return try {
            auth.createUserWithEmailAndPassword(email, pin).await().user
                ?: throw PhonePinAuthError("Account creation did not return a learner account. Please try again.")
        } catch (error: PhonePinAuthError) {
            throw error
        } catch (error: FirebaseAuthUserCollisionException) {
            throw PhonePinAuthError("This phone number already has a Kasukulu account. Sign in instead.", error)
        } catch (error: FirebaseAuthException) {
            throw PhonePinAuthError(friendlyMessage(error.errorCode), error)
        } catch (error: Exception) {
            throw PhonePinAuthError("Could not create your account. Check your internet connection and try again.", error)
        }
    }

    fun signOut() = auth.signOut()

    companion object {
        /** Mirrors the accepted phone formats in the existing web application. */
        fun normalizeZambianPhone(input: String): String? {
            var digits = input.replace(Regex("[^\\d+]"), "")
            if (digits.startsWith("+")) digits = digits.drop(1)
            else if (digits.startsWith("00")) digits = digits.drop(2)
            if (digits.startsWith("260")) digits = digits.drop(3)
            else if (digits.startsWith("0")) digits = digits.drop(1)
            if (!digits.matches(Regex("^[79]\\d{8}$"))) return null
            return "+260$digits"
        }


        fun isStrongNewPin(pin: String): Boolean {
            if (pin.length != 6 || pin.any { !it.isDigit() }) return false
            if (pin.all { it == pin.first() }) return false
            return pin !in setOf("012345", "123456", "654321", "543210")
        }

        private fun friendlyMessage(code: String): String = when (code) {
            "ERROR_INVALID_CREDENTIAL", "ERROR_WRONG_PASSWORD", "ERROR_USER_NOT_FOUND",
            "ERROR_INVALID_LOGIN_CREDENTIALS" -> "Wrong phone number or PIN. Check them and try again."
            "ERROR_TOO_MANY_REQUESTS" -> "Too many tries. Please wait a few minutes and try again."
            "ERROR_NETWORK_REQUEST_FAILED" -> "No internet connection. Check your data or Wi-Fi and try again."
            "ERROR_USER_DISABLED" -> "This account is currently disabled. Please contact Kasukulu support."
            "ERROR_OPERATION_NOT_ALLOWED" -> "Phone/PIN sign-in is not enabled in the Kasukulu Firebase project yet."
            else -> "Sign-in did not work. Please check your details and try again."
        }
    }
}

class PhonePinAuthError(
    override val message: String,
    cause: Throwable? = null
) : Exception(message, cause)
