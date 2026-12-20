import { useCallback, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { PAYWALL, type Feature } from "../data/payments";
import { getDeviceId } from "./deviceId";

export const WALLET_EVENT = "kasukulu:wallet-refresh";

export interface Wallet {
  minutes: number;
  access: Record<string, number>; // "all" | "lessons" | "papers" -> expiry in ms
  subjects: Record<string, number>; // paid subject name -> expiry in ms
}

const EMPTY: Wallet = { minutes: 0, access: {}, subjects: {} };

/** Subjects the learner has paid for and that are still active. */
export function activeSubjects(w: Wallet | null, now = Date.now()): string[] {
  return Object.entries(w?.subjects ?? {})
    .filter(([, until]) => until > now)
    .map(([name]) => name);
}

export async function fetchWallet(): Promise<Wallet | null> {
  try {
    const snap = await getDoc(doc(db, "token_wallets", getDeviceId()));
    if (!snap.exists()) return { ...EMPTY };
    const d = snap.data();
    const access: Record<string, number> = {};
    for (const k of ["all", "lessons", "papers"]) {
      const v = Number(d.access?.[k]);
      if (Number.isFinite(v) && v > 0) access[k] = v;
    }
    const subjects: Record<string, number> = {};
    const sa = d.subjectAccess ?? {};
    for (const k of Object.keys(sa)) {
      const v = Number(sa[k]);
      if (Number.isFinite(v) && v > 0) subjects[k] = v;
    }
    return { minutes: Math.max(0, Number(d.minutes) || 0), access, subjects };
  } catch {
    return null; // could not check: do not lock people out because of a network problem
  }
}

export function hasAccess(w: Wallet | null, feature: Feature, now = Date.now()): boolean {
  if (!PAYWALL[feature]) return true;
  if (w === null) return true;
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
