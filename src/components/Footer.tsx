import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, MessageCircle, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const WHATSAPP = "https://wa.me/971542777736";
const PHONE = "tel:+971542777736";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-emerald text-[var(--ivory)] pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="grid h-11 w-11 place-items-center rounded-md border border-[var(--gold)]/50 font-display text-base font-bold text-[var(--gold)]">FL</div>
              <div>
                <div className="font-display text-lg font-semibold">{t("brand.name")}</div>
                <div className="text-xs uppercase tracking-wider text-[var(--ivory)]/70">{t("brand.tag")}</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-[var(--ivory)]/80 leading-relaxed">{t("footer.tag")}</p>
            <div className="mt-5 flex gap-3">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-4 py-2 text-xs font-semibold text-[var(--gold-foreground)]">
                <MessageCircle className="h-3.5 w-3.5" /> {t("footer.contact")}
              </a>
              <a href={PHONE} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ivory)]/30 px-4 py-2 text-xs font-medium text-[var(--ivory)]">
                <Phone className="h-3.5 w-3.5" /> +971 54 277 7736
              </a>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[var(--gold)]/90 mb-3">Navigate</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-[var(--ivory)]/85 hover:text-[var(--gold)]">{t("nav.home")}</Link></li>
              <li><Link to="/about" className="text-[var(--ivory)]/85 hover:text-[var(--gold)]">{t("nav.about")}</Link></li>
              <li><Link to="/contact" className="text-[var(--ivory)]/85 hover:text-[var(--gold)]">{t("nav.consult")}</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[var(--gold)]/90 mb-3">{t("footer.social")}</div>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/farhad_lotfim" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--ivory)]/25 hover:bg-[var(--gold)] hover:text-[var(--gold-foreground)] hover:border-transparent transition">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://www.youtube.com/@farhad_lotfim" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--ivory)]/25 hover:bg-[var(--gold)] hover:text-[var(--gold-foreground)] hover:border-transparent transition">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-[var(--ivory)]/15 pt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs text-[var(--ivory)]/65">
          <div>© {new Date().getFullYear()} {t("brand.name")}. {t("footer.rights")}</div>
          <div className="max-w-xl leading-relaxed">{t("footer.disclaimer")}</div>
        </div>
      </div>
    </footer>
  );
}
