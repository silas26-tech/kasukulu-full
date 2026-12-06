// Chrome fires "beforeinstallprompt" once, often before the screen has finished loading.
// This file listens from the very start and keeps the event, so the Install button can use it later.

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const FLAG = "kasukulu_installed_v1";
let saved: BeforeInstallPromptEvent | null = null;
let installed = false;

function setFlag(on: boolean) {
  try {
    if (on) localStorage.setItem(FLAG, "1");
    else localStorage.removeItem(FLAG);
  } catch {
    /* storage blocked */
  }
}
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    saved = e as BeforeInstallPromptEvent;
    // The browser offers installing, so the app is not installed (any more).
    installed = false;
    setFlag(false);
    notify();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    setFlag(true);
    saved = null;
    notify();
  });
}

export function getSavedInstallPrompt(): BeforeInstallPromptEvent | null {
  return saved;
}
export function wasJustInstalled(): boolean {
  return installed;
}
export function clearSavedInstallPrompt(): void {
  saved = null;
  notify();
}
export function subscribeInstallPrompt(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** True when Kasukulu is installed on this device (running as the app, or installed earlier). */
export function isAppInstalled(): boolean {
  if (typeof window === "undefined") return false;
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  if (standalone) {
    setFlag(true);
    return true;
  }
  if (installed) return true;
  try {
    return localStorage.getItem(FLAG) === "1";
  } catch {
    return false;
  }
}
