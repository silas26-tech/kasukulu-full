import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Download, Smartphone, X } from "lucide-react";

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
  const [isIOS, setIsIOS] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setIsInstalled(isAppInstalled());

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const sync = () => {
      setDeferredPrompt(getSavedInstallPrompt());
      if (wasJustInstalled() || isAppInstalled()) setIsInstalled(true);
      else if (getSavedInstallPrompt()) setIsInstalled(false);
    };
    sync();
    return subscribeInstallPrompt(sync);
  }, []);

  if (Capacitor.isNativePlatform() || isInstalled) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setIsInstalled(true);
        setDeferredPrompt(null);
        clearSavedInstallPrompt();
      }
    } else {
      setShowModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        title="Install Kasukulu App on your device"
      >
        <Download className="w-3.5 h-3.5 text-amber-300" />
        <span>Install App</span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-semibold text-slate-900">
                  Install Kasukulu App
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <p>
                  To install Kasukulu on your iPhone or iPad:
                </p>
                <ol className="list-decimal pl-4 space-y-1.5">
                  <li>
                    Tap the <strong className="text-slate-900">Share</strong> button <span className="inline-block px-1.5 py-0.5 bg-slate-100 rounded font-mono text-[11px]">⎋ / ⬆</span> in your Safari browser toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong className="text-slate-900">Add to Home Screen</strong> <span className="inline-block px-1.5 py-0.5 bg-slate-100 rounded font-mono text-[11px]">➕</span>.
                  </li>
                  <li>
                    Tap <strong className="text-slate-900">Add</strong> in the top right corner.
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <p>
                  To install Kasukulu from your Android or desktop browser:
                </p>
                <ol className="list-decimal pl-4 space-y-1.5">
                  <li>
                    Open your browser menu (<strong className="text-slate-900">⋮</strong> or <strong className="text-slate-900">⋯</strong>) in the top right.
                  </li>
                  <li>
                    Select <strong className="text-slate-900">Install app</strong> or <strong className="text-slate-900">Add to Home screen</strong>.
                  </li>
                  <li>
                    Confirm to add Kasukulu to your device. Some saved lessons and papers may be available offline; live tutors, account sync and new content need an internet connection.
                  </li>
                </ol>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="w-full py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
