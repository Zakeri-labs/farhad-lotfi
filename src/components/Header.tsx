import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, MessageCircle } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";

const WHATSAPP = "https://wa.me/971542777736";

export function Header({ overlay = false }: { overlay?: boolean }) {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isRtl = i18n.dir() === "rtl";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = overlay && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          transparent && !open
            ? "bg-transparent"
            : open
              ? "border-b border-white/10 bg-[var(--emerald)]/95 backdrop-blur-md shadow-card"
              : "border-b border-border bg-background/85 backdrop-blur-md shadow-card"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-md gradient-emerald font-display text-base font-bold text-[var(--ivory)] shadow-luxe">
              FL
            </div>
            <div className="leading-tight">
              <div className={`font-display text-base font-semibold ${transparent && !open ? "text-[var(--ivory)]" : "text-foreground"}`}>
                {t("brand.name")}
              </div>
              <div className={`text-[10.5px] uppercase tracking-wider ${transparent && !open ? "text-[var(--ivory)]/80" : "text-muted-foreground"}`}>
                {t("brand.tag")}
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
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
              className="hidden items-center gap-1.5 rounded-full gradient-emerald px-4 py-2 text-xs font-semibold text-[var(--ivory)] shadow-luxe transition hover:opacity-90 md:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t("nav.book")}
            </a>
            <button
              className={`grid h-10 w-10 place-items-center rounded-md border lg:hidden ${
                transparent && !open ? "border-[var(--ivory)]/30 text-[var(--ivory)]" : "border-border text-foreground"
              }`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="absolute inset-0 bg-foreground/50 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />

          <div
            className={`absolute inset-y-0 z-10 flex w-[86%] max-w-sm flex-col overflow-hidden bg-[var(--emerald)] text-[var(--ivory)] shadow-luxe ${
              isRtl ? "left-0 border-r border-white/12" : "right-0 border-l border-white/12"
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 22%, rgba(8,28,22,0.18) 100%)",
              }}
            />

            <div className="relative flex h-full flex-col">
              <div className="border-b border-white/12 px-4 py-4">
                <div className={`relative min-h-10 ${isRtl ? "text-right" : "text-left"}`}>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className={`absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-md border border-white/20 bg-white/5 ${
                      isRtl ? "left-0" : "right-0"
                    }`}
                  >
                    <X className="h-5 w-5" />
                  </button>
                  <div className={isRtl ? "pl-14" : "pr-14"}>
                    <div className="font-display text-xl font-semibold">{t("brand.name")}</div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--ivory)]/68">{t("brand.tag")}</div>
                  </div>
                </div>
              </div>

              <nav className="relative flex flex-1 flex-col justify-start gap-2 px-4 py-6">
                {[
                  { to: "/", label: t("nav.home") },
                  { to: "/about", label: t("nav.about") },
                  { to: "/contact", label: t("nav.consult") },
                ].map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`rounded-2xl border border-white/10 bg-white/4 px-4 py-4 text-lg font-medium text-[var(--ivory)] transition hover:bg-white/10 ${
                      isRtl ? "text-right" : "text-left"
                    }`}
                    activeProps={{ className: "border-[var(--gold)]/40 bg-white/12 text-[var(--gold)]" }}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="relative border-t border-white/12 px-4 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3.5 text-sm font-semibold text-[var(--gold-foreground)] shadow-luxe"
                >
                  <MessageCircle className="h-4 w-4" /> {t("nav.book")}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
