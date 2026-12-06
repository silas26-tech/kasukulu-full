// Gives each browser a random anonymous ID so the server can give every learner
// their own daily AI allowance (instead of everyone on one WiFi sharing one).
const KEY = "kasukulu_device_id_v1";

function makeId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function getDeviceId(): string {
  try {
    const existing = localStorage.getItem(KEY);
    if (existing && /^[a-f0-9]{32}$/.test(existing)) return existing;
    const fresh = makeId();
    localStorage.setItem(KEY, fresh);
    return fresh;
  } catch {
    return makeId(); // storage blocked: still unique for this page visit
  }
}

let installed = false;

/** The sign-in token (if the learner is signed in), so the server can count AI use per account. */
async function authHeader(): Promise<string | null> {
  try {
    const { auth } = await import("../firebase");
    const user = auth.currentUser;
    return user ? await user.getIdToken() : null;
  } catch {
    return null;
  }
}

/** Adds the device ID header to every request this app makes to its own /api. */
export function installDeviceIdHeader(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const id = getDeviceId();
  const original = window.fetch.bind(window);
  const friendly = () =>
    new Error("Can't reach Kasukulu right now. Check your internet (or data bundle) and try again.");
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    let apiInit: RequestInit | null = null;
    try {
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
          ? input.href
          : input.url;
      const parsed = new URL(url, window.location.origin);
      if (parsed.origin === window.location.origin && parsed.pathname.startsWith("/api/")) {
        const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
        headers.set("X-Kasukulu-Device", id);
        const token = await authHeader();
        if (token) headers.set("X-Kasukulu-Auth", token);
        apiInit = { ...init, headers };
      }
    } catch {
      apiInit = null; // send the plain request
    }
    if (!apiInit) return original(input, init);

    let response: Response;
    try {
      response = await original(input, apiInit);
    } catch (err) {
      // A cancelled request is not a connection problem.
      if (err instanceof DOMException && err.name === "AbortError") throw err;
      // Browsers say "Failed to fetch" / "Load failed" here. Say something a learner understands.
      if (err instanceof TypeError) throw friendly();
      throw err;
    }
    if (response.status === 429) {
      // Tell the app, so it can show a friendly "come back tomorrow" screen.
      void response
        .clone()
        .json()
        .then((body) => {
          const retry = Number(response.headers.get("Retry-After"));
          window.dispatchEvent(
            new CustomEvent("kasukulu:ai-limit", {
              detail: {
                message: String(body?.error ?? ""),
                retryAfterSec: Number.isFinite(retry) && retry > 0 ? retry : 60,
              },
            })
          );
        })
        .catch(() => {});
    }
    return response;
  };
}
