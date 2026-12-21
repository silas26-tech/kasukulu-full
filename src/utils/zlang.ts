// Which Zambian language a learner studies in the "Zambian Languages" subject.
export const ZAMBIAN_LANGS = ["Bemba", "Nyanja", "Tonga", "Lozi", "Kaonde", "Lunda", "Luvale"] as const;

const KEY = "kasukulu_zlang_v1";

export function getZLang(): string {
  try {
    const v = localStorage.getItem(KEY) ?? "";
    return (ZAMBIAN_LANGS as readonly string[]).includes(v) ? v : "";
  } catch {
    return "";
  }
}

export function setZLang(lang: string): void {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* ignore */
  }
}

/** Extra line added to the learner's message so the tutor teaches in the chosen language. */
export function zlangNote(subject: string | undefined): string {
  if (!subject || !subject.startsWith("Zambian Languages")) return "";
  const lang = getZLang();
  return lang
    ? `\n\n(I study ${lang} in Zambian Languages. Teach and give examples in ${lang}, and explain in simple English.)`
    : `\n\n(Before teaching, ask me which Zambian language I study: Bemba, Nyanja, Tonga, Lozi, Kaonde, Lunda or Luvale.)`;
}
