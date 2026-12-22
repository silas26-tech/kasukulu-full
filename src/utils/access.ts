import { useCallback, useEffect, useState } from "react";
import { PAYWALL, type Feature } from "../data/payments";
import { getDeviceId } from "./deviceId";

export const WALLET_EVENT = "kasukulu:wallet-refresh";

export interface Wallet {
  minutes: number;
  access: Record<string, number>; // "all" | "lessons" | "papers" -> expiry in ms
  subjects: Record<string, number>; // paid subject name -> expiry in ms
  subjectCycles: Record<string, number>; // first verified package date per subject
  subjectGrades: Record<string, string>; // grade covered by each selected subject
  subjectStages: Record<string, number>; // highest paid monthly stage per subject
}

const EMPTY: Wallet = { minutes: 0, access: {}, subjects: {}, subjectCycles: {}, subjectGrades: {}, subjectStages: {} };

/** Subjects the learner has paid for and that are still active. */
export function activeSubjects(w: Wallet | null, now = Date.now()): string[] {
  return Object.entries(w?.subjects ?? {})
    .filter(([, until]) => until > now)
    .map(([name]) => name);
}

export async function fetchWallet(): Promise<Wallet | null> {
  try {
    const response = await fetch("/api/me/wallet", { cache: "no-store", headers: { "X-Kasukulu-Device": getDeviceId() } });
    if (!response.ok) return null;
    const data = await response.json() as Partial<Wallet>;
    const toExpiryMap = (value: unknown): Record<string, number> => {
      if (!value || typeof value !== "object" || Array.isArray(value)) return {};
      return Object.fromEntries(Object.entries(value as Record<string, unknown>)
        .map(([key, raw]) => [key, Number(raw)])
        .filter(([, expiry]) => Number.isFinite(Number(expiry)) && Number(expiry) > 0));
    };
    return {
      minutes: Math.max(0, Number(data.minutes) || 0),
      access: toExpiryMap(data.access),
      subjects: toExpiryMap(data.subjects),
      subjectCycles: toExpiryMap(data.subjectCycles),
      subjectGrades: data.subjectGrades && typeof data.subjectGrades === "object" ? data.subjectGrades as Record<string, string> : {},\n      subjectStages: toExpiryMap(data.subjectStages),
    };
  } catch {
    return null; // verification unavailable: paid features remain locked
  }
}

export function hasAccess(w: Wallet | null, feature: Feature, now = Date.now()): boolean {
  if (!PAYWALL[feature]) return true;
  if (w === null) return false;
  return (w.access.all ?? 0) > now || (w.access[feature] ?? 0) > now;
}

export function useWallet(): { wallet: Wallet | null; loading: boolean; refresh: () => void } {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(() => {
    setLoading(true);
    void fetchWallet().then((w) => {
      setWallet(w);
      setLoading(false);
    });
  }, []);
  useEffect(() => {
    refresh();
    window.addEventListener(WALLET_EVENT, refresh);
    return () => window.removeEventListener(WALLET_EVENT, refresh);
  }, [refresh]);
  return { wallet, loading, refresh };
}
