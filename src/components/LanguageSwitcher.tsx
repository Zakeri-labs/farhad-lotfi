import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import { useState } from "react";

const LANGS = [
  { code: "en", label: "EN" },
  { code: "fa", label: "FA" },
  { code: "ar", label: "AR" },
];

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const current = LANGS.find((l) => l.code === i18n.language.split("-")[0]) ?? LANGS[0];
  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur transition hover:border-gold hover:text-emerald ring-focus"
        aria-label="Change language"
      >
        <Globe className="h-3.5 w-3.5" />
        {current.label}
      </button>
      {open && (
        <div className="absolute end-0 top-full mt-1 z-50 min-w-[7rem] overflow-hidden rounded-lg border border-border bg-card shadow-luxe">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => { i18n.changeLanguage(l.code); setOpen(false); }}
              className={`block w-full px-3 py-2 text-left text-sm transition hover:bg-secondary ${
                current.code === l.code ? "text-emerald font-semibold" : "text-foreground/80"
              }`}
            >
              {l.label} · {l.code === "en" ? "English" : l.code === "fa" ? "فارسی" : "العربية"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
