import { Link } from "@tanstack/react-router";
import { Home, User, ClipboardList, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const WHATSAPP = "https://wa.me/971542777736";

export function MobileBottomNav() {
  const { t } = useTranslation();
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-background/95 backdrop-blur border-t border-border shadow-[0_-6px_24px_-12px_rgba(0,0,0,0.15)]">
      <div className="grid grid-cols-4 text-[11px] font-medium">
        <Link to="/" className="flex flex-col items-center gap-1 py-2.5 text-foreground/75" activeProps={{ className: "text-emerald" }}>
          <Home className="h-5 w-5" /> {t("nav.home")}
        </Link>
        <Link to="/about" className="flex flex-col items-center gap-1 py-2.5 text-foreground/75" activeProps={{ className: "text-emerald" }}>
          <User className="h-5 w-5" /> {t("nav.about")}
        </Link>
        <Link to="/contact" className="flex flex-col items-center gap-1 py-2.5 text-foreground/75" activeProps={{ className: "text-emerald" }}>
          <ClipboardList className="h-5 w-5" /> {t("nav.consult")}
        </Link>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-[var(--ivory)] gradient-emerald">
          <MessageCircle className="h-5 w-5" /> {t("nav.whatsapp")}
        </a>
      </div>
    </nav>
  );
}
