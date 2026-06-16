import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, MessageCircle } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";

const WHATSAPP = "https://wa.me/971542777736";

export function Header({ overlay = false }: { overlay?: boolean }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = overlay && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-background/85 backdrop-blur-md border-b border-border shadow-card"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="grid h-10 w-10 place-items-center rounded-md gradient-emerald text-[var(--ivory)] font-display text-base font-bold shadow-luxe">
            FL
          </div>
          <div className="leading-tight">
            <div className={`font-display text-base font-semibold ${transparent ? "text-[var(--ivory)]" : "text-foreground"}`}>
              {t("brand.name")}
            </div>
            <div className={`text-[10.5px] tracking-wider uppercase ${transparent ? "text-[var(--ivory)]/80" : "text-muted-foreground"}`}>
              {t("brand.tag")}
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {[
            { to: "/", label: t("nav.home") },
            { to: "/about", label: t("nav.about") },
            { to: "/contact", label: t("nav.consult") },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition ${transparent ? "text-[var(--ivory)]/95 hover:text-gold" : "text-foreground/85 hover:text-emerald"}`}
              activeProps={{ className: transparent ? "text-gold" : "text-emerald" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full gradient-emerald px-4 py-2 text-xs font-semibold text-[var(--ivory)] shadow-luxe transition hover:opacity-90"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t("nav.book")}
          </a>
          <button
            className={`lg:hidden grid h-10 w-10 place-items-center rounded-md border ${transparent ? "border-[var(--ivory)]/30 text-[var(--ivory)]" : "border-border text-foreground"}`}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 end-0 w-[85%] max-w-sm gradient-emerald text-[var(--ivory)] shadow-luxe flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
              <div>
                <div className="font-display text-lg font-semibold">{t("brand.name")}</div>
                <div className="text-[11px] uppercase tracking-wider text-[var(--ivory)]/70">{t("brand.tag")}</div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-md border border-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-5 py-6 flex flex-col gap-1">
              {[
                { to: "/", label: t("nav.home") },
                { to: "/about", label: t("nav.about") },
                { to: "/contact", label: t("nav.consult") },
              ].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[var(--ivory)] hover:bg-white/10"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="px-5 pb-6 space-y-2">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[var(--gold-foreground)] shadow-luxe">
                <MessageCircle className="h-4 w-4" /> {t("nav.book")}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
