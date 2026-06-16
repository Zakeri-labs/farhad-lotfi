import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { MobileBottomNav } from "../components/MobileBottomNav";
import { Reveal } from "../components/Reveal";
import { ShieldCheck, Languages, Youtube, Instagram, Check } from "lucide-react";
import farhad from "../assets/farhad-portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Farhad Lotfi | Dubai Real Estate Consultant" },
      { name: "description", content: "Farhad Lotfi is a Senior Dubai Real Estate Consultant helping Persian-speaking buyers make better property decisions." },
      { property: "og:title", content: "About Farhad Lotfi" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <Header />
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-secondary/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-5 items-center">
          <Reveal className="lg:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-emerald">{t("brand.tag")}</div>
            <h1 className="mt-3 font-display text-4xl lg:text-5xl font-semibold leading-tight">{t("about.title")}</h1>
            <p className="mt-4 text-muted-foreground">{t("about.sub")}</p>
          </Reveal>
          <Reveal className="lg:col-span-2">
            <img src={farhad} alt="Farhad Lotfi" width={800} height={1000} loading="lazy" className="rounded-2xl shadow-luxe object-cover w-full aspect-[4/5]" />
          </Reveal>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold">{t("about.positionT")}</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">{t("about.positionB")}</p>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold">{t("about.trustT")}</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2.5">
              {(t("about.trust", { returnObjects: true }) as string[]).map((p, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <Check className="h-4 w-4 mt-1 text-emerald shrink-0" />{p}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-3">
              <a href="https://www.instagram.com/farhad_lotfim" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:border-gold transition"><Instagram className="h-4 w-4" /> Instagram</a>
              <a href="https://www.youtube.com/@farhad_lotfim" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:border-gold transition"><Youtube className="h-4 w-4" /> YouTube</a>
            </div>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold">{t("about.philT")}</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">{t("about.philB")}</p>
          </Reveal>
          <Reveal>
            <div className="rounded-2xl gradient-emerald p-8 text-[var(--ivory)] shadow-luxe text-center">
              <ShieldCheck className="mx-auto h-8 w-8 text-[var(--gold)]" />
              <p className="mt-3 text-[var(--ivory)]/85"><Languages className="inline h-4 w-4 me-1" />{t("brand.tag")}</p>
              <Link to="/contact" className="mt-5 inline-flex rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--gold-foreground)]">{t("about.cta")}</Link>
            </div>
          </Reveal>
        </div>
      </section>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
