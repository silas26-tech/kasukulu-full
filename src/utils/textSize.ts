// Lets a learner make all text bigger. The size is remembered on the phone.
const KEY = "kasukulu_text_size_v1";

export type TextSize = "normal" | "large" | "xlarge";

const PERCENT: Record<TextSize, string> = {
  normal: "100%",
  large: "112.5%",
  xlarge: "125%",
};

export function getTextSize(): TextSize {
  try {
    const v = localStorage.getItem(KEY);
    return v === "large" || v === "xlarge" ? v : "normal";
  } catch {
    return "normal";
  }
}

export function setTextSize(size: TextSize): void {
  try {
    localStorage.setItem(KEY, size);
  } catch {
    // ignore
  }
  document.documentElement.style.fontSize = PERCENT[size];
}

if (typeof document !== "undefined") {
  document.documentElement.style.fontSize = PERCENT[getTextSize()];
}
