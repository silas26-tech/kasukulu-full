import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

/** Tells the learner clearly when the phone has no internet, and what still works. */
export function ConnectionBanner() {
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator === "undefined" ? true : navigator.onLine !== false
  );
  const [justBack, setJustBack] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const goOffline = () => {
      setOnline(false);
      setJustBack(false);
    };
    const goOnline = () => {
      setOnline(true);
      setJustBack(true);
      timer = window.setTimeout(() => setJustBack(false), 3500);
    };
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  if (online && !justBack) return null;

  if (online) {
    return (
      <div role="status" className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2 flex items-center justify-center gap-2">
        <Wifi className="w-4 h-4" />
        You are back online.
      </div>
    );
  }

  return (
    <div role="alert" className="bg-amber-100 border-b border-amber-300 text-amber-950 text-xs px-4 py-2.5 flex items-start sm:items-center justify-center gap-2">
      <WifiOff className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
      <span>
        <span className="font-bold">No internet.</span> Lessons saved on your phone still open. Tutors, quizzes and new
        lessons need internet.
      </span>
    </div>
  );
}
