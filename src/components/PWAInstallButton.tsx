import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Download, Smartphone, X, BookOpen, Wifi } from "lucide-react";

import {
  clearSavedInstallPrompt,
  getSavedInstallPrompt,
  isAppInstalled,
  subscribeInstallPrompt,
  wasJustInstalled,
  type BeforeInstallPromptEvent,
} from "../utils/installPrompt";

export function PWAInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(getSavedInstallPrompt);
  const [isInstalled, setIsInstalled] = useState(false);
  const [device, setDevice] = useState<"ios" | "android" | "desktop">("desktop");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setIsInstalled(isAppInstalled());
    const ua = window.navigator.userAgent.toLowerCase();
    setDevice(/iphone|ipad|ipod/.test(ua) ? "ios" : /android/.test(ua) ? "android" : "desktop");

    const sync = () => {
      setDeferredPrompt(getSavedInstallPrompt());
      if (wasJustInstalled() || isAppInstalled()) setIsInstalled(true);
      else if (getSavedInstallPrompt()) setIsInstalled(false);
    };
    sync();
    return subscribeInstallPrompt(sync);
  }, []);

  useEffect(() => {
    if (!showModal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowModal(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showModal]);

  if (Capacitor.isNativePlatform() || isInstalled) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          setIsInstalled(true);
          setDeferredPrompt(null);
          clearSavedInstallPrompt();
          return;
        }
      } catch {
        // If the browser declines to show its native prompt, show clear manual steps.
      }
    }
    setShowModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#287A34] hover:bg-[#226B2D] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
        title="Install Kasukulu on your device"
      >
        <Download className="w-4 h-4" />
        <span>Install Kasukulu</span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-sm p-0 sm:p-4"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setShowModal(false); }}
        >
          <section
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#F8FBF5] border border-[#DCE8D7] p-5 sm:p-6 shadow-2xl space-y-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kasukulu-install-title"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img src="/pwa-192x192.png" alt="" className="h-14 w-14 rounded-2xl shadow-sm" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#56804A]">Your learning app</p>
                  <h2 id="kasukulu-install-title" className="text-xl font-extrabold text-[#30412B]">Install Kasukulu</h2>
                  <p className="text-xs text-[#687761] mt-0.5">Add it to your home screen for easy access.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-white rounded-xl"
                aria-label="Close install instructions"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-white border border-[#E3EBDD] p-3">
                <BookOpen className="w-5 h-5 text-[#31883B] mb-2" />
                <p className="text-xs font-bold text-[#30412B]">One-tap access</p>
                <p className="text-[11px] text-[#71806B] mt-1">Open Kasukulu from your home screen.</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#E3EBDD] p-3">
                <Wifi className="w-5 h-5 text-[#31883B] mb-2" />
                <p className="text-xs font-bold text-[#30412B]">Study on the go</p>
                <p className="text-[11px] text-[#71806B] mt-1">Previously saved papers can be available offline.</p>
              </div>
            </div>

            {device === "ios" ? (
              <div className="space-y-3 text-sm text-[#52634D] leading-relaxed">
                <p className="font-bold text-[#30412B]">On iPhone or iPad</p>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Open this page in <strong>Safari</strong>.</li>
                  <li>Tap the <strong>Share</strong> icon in Safari.</li>
                  <li>Choose <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.</li>
                </ol>
              </div>
            ) : device === "android" ? (
              <div className="space-y-3 text-sm text-[#52634D] leading-relaxed">
                <p className="font-bold text-[#30412B]">On your Android phone</p>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Open Kasukulu in <strong>Chrome</strong> or your preferred supported browser.</li>
                  <li>Tap the browser menu <strong>⋮</strong> at the top.</li>
                  <li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
                  <li>Confirm. Kasukulu will appear with your other apps.</li>
                </ol>
                <p className="text-xs text-[#71806B]">If you opened Kasukulu inside WhatsApp or Facebook, use the menu to open it in Chrome first.</p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-[#52634D] leading-relaxed">
                <p className="font-bold text-[#30412B]">On your computer</p>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Use Chrome or Microsoft Edge.</li>
                  <li>Select the install icon in the address bar, or open the browser menu.</li>
                  <li>Choose <strong>Install Kasukulu</strong> and confirm.</li>
                </ol>
              </div>
            )}

            <p className="text-[11px] leading-relaxed text-[#71806B]">Installation is free. New lessons, live tutors and account synchronisation still need an internet connection.</p>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="w-full py-3 rounded-2xl bg-[#287A34] text-white text-sm font-bold hover:bg-[#226B2D] transition-colors"
            >
              Okay, understood
            </button>
          </section>
        </div>
      )}
    </>
  );
}
