import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { MobileBottomNav } from "../components/MobileBottomNav";
import { Reveal } from "../components/Reveal";
import { LeadForm } from "../components/LeadForm";
import { MessageCircle, Phone, Instagram, Youtube, Check, ChevronDown } from "lucide-react";
import { useState } from "react";

const WHATSAPP = "https://wa.me/971542777736";
const PHONE = "tel:+971542777736";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Dubai Property Consultation | Farhad Lotfi" },
      { name: "description", content: "Book a Dubai property consultation with Farhad Lotfi. Submit your requirement and receive structured guidance." },
      { property: "og:title", content: "Book a Dubai Property Consultation" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useTranslation();
  const faqItems = (t("faq.items", { returnObjects: true }) as any[]).slice(0, 3);
  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <Header />
      <section className="pt-28 pb-12 lg:pt-36 bg-secondary/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-emerald">{t("form.eyebrow")}</div>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-semibold leading-tight">{t("contact.title")}</h1>
          <p className="mt-4 text-muted-foreground">{t("contact.sub")}</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <LeadForm />
          </Reveal>
          <Reveal className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl gradient-emerald p-6 text-[var(--ivory)] shadow-luxe">
              <h2 className="font-display text-xl font-semibold text-[var(--gold)]">{t("contact.directT")}</h2>
              <div className="mt-4 space-y-2.5">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg bg-[var(--ivory)]/10 px-4 py-3 text-sm hover:bg-[var(--ivory)]/15 transition">
                  <MessageCircle className="h-4 w-4 text-[var(--gold)]" /> {t("contact.wa")} · +971 54 277 7736
                </a>
                <a href={PHONE} className="flex items-center gap-3 rounded-lg bg-[var(--ivory)]/10 px-4 py-3 text-sm hover:bg-[var(--ivory)]/15 transition">
                  <Phone className="h-4 w-4 text-[var(--gold)]" /> {t("contact.phone")} · +971 54 277 7736
                </a>
                <a href="https://www.instagram.com/farhad_lotfim" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg bg-[var(--ivory)]/10 px-4 py-3 text-sm hover:bg-[var(--ivory)]/15 transition">
                  <Instagram className="h-4 w-4 text-[var(--gold)]" /> {t("contact.ig")}
                </a>
                <a href="https://www.youtube.com/@farhad_lotfim" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg bg-[var(--ivory)]/10 px-4 py-3 text-sm hover:bg-[var(--ivory)]/15 transition">
                  <Youtube className="h-4 w-4 text-[var(--gold)]" /> {t("contact.yt")}
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-semibold">{t("contact.nextT")}</h2>
              <ul className="mt-4 space-y-2.5">
                {(t("contact.next", { returnObjects: true }) as string[]).map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/85"><Check className="h-4 w-4 mt-1 text-emerald shrink-0" /> {s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-secondary/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl lg:text-3xl font-semibold text-center">{t("faq.title")}</h2>
          <div className="mt-8 space-y-3">
            {faqItems.map((it, i) => <Faq key={i} q={it.q} a={it.a} />)}
          </div>
        </div>
      </section>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border bg-card transition ${open ? "border-gold shadow-card" : "border-border"}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-start gap-3 justify-between p-5 text-start">
        <span className="font-medium text-foreground/90">{q}</span>
        <ChevronDown className={`h-5 w-5 text-emerald shrink-0 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</div>}
    </div>
  );
}
