// Chrome fires "beforeinstallprompt" once, often before the screen has finished loading.
// This file listens from the very start and keeps the event, so the Install button can use it later.

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

let saved: BeforeInstallPromptEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    saved = e as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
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
