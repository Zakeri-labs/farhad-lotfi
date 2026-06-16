import { useEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import "../i18n";
import { isRTL } from "../i18n";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  useEffect(() => {
    const apply = (lng: string) => {
      if (typeof document === "undefined") return;
      document.documentElement.lang = lng;
      document.documentElement.dir = isRTL(lng) ? "rtl" : "ltr";
    };
    apply(i18n.language);
    i18n.on("languageChanged", apply);
    return () => { i18n.off("languageChanged", apply); };
  }, [i18n]);
  return <>{children}</>;
}
