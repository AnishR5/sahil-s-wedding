"use client";

import { createContext, useContext, useEffect } from "react";
import { STRINGS, type Lang, type Variant } from "./strings";

export type { Dict, Lang, Variant } from "./strings";
export { STRINGS } from "./strings";

const LangContext = createContext<{ lang: Lang; variant: Variant }>({ lang: "en", variant: "full" });

/** Wraps a page: sets its language (and the document's) and which invitation it is. */
export function LangProvider({ lang, variant, children }: { lang: Lang; variant: Variant; children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, variant }}>
      <div lang={lang} className="contents">
        {children}
      </div>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext).lang;
export const useVariant = () => useContext(LangContext).variant;
export const useT = () => STRINGS[useLang()];
