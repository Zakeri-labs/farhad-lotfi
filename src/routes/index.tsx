import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck, Award, Building2, Landmark, Languages,
  MapPin, Home as HomeIcon, TrendingUp, Wallet, Compass,
  Target, Coins, Crown, Key, Calendar, Building, CreditCard,
  ArrowRight, ChevronDown, MessageCircle, Phone, Check,
  Flame, HardHat, MapPinOff, TrendingDown, Lock, ShieldAlert,
  Eye, Users, Gem, BedDouble, Bath, Square,
} from "lucide-react";
import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { MobileBottomNav } from "../components/MobileBottomNav";
import { Reveal } from "../components/Reveal";
import { LeadForm } from "../components/LeadForm";
import heroImage from "../assets/hero-image.jpg";
import heroImageMobile from "../assets/hero-image-mobile.png";
import pathInvestment from "../assets/Investment-Growth.jpg";
import pathRental from "../assets/Rental-Income.png";
import pathLuxury from "../assets/Luxury-Living.jpg";
import pathReady from "../assets/Ready-to-Move.png";
import pathOffplan from "../assets/Off-Plan-Entry.jpg";
import pathCommercial from "../assets/Commercial-Property.jpg";
import pathLoan from "../assets/Bank-Loan-Support.jpg";
import skyline from "../assets/dubai-skyline.jpg";
import typeOffplan from "../assets/type-offplan.jpg";
import typeReady from "../assets/type-ready.jpg";
import typeLuxury from "../assets/type-luxury.jpg";
import typeCommercial from "../assets/type-commercial.jpg";
import areaIntel from "../assets/area-intel.jpg";
import farhad from "../assets/farhad-portrait.jpg";

const WHATSAPP = "https://wa.me/971542777736";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Farhad Lotfi | Dubai Property Decision Advisor" },
      { name: "description", content: "Persian-speaking Dubai Real Estate Consultant. Smarter property decisions across off-plan, ready, luxury, commercial, and financing." },
      { property: "og:title", content: "Farhad Lotfi | Dubai Property Decision Advisor" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-emerald">
      <span className="h-px w-6 bg-emerald" /> {children}
    </div>
  );
}

function HomePage() {
  const { t, i18n } = useTranslation();
  const reduce = useReducedMotion();
  const isRtl = i18n.dir() === "rtl";

  const riskIcons = [HardHat, MapPinOff, Building2, TrendingDown, CreditCard, Lock];
  const pathIcons = [TrendingUp, Coins, Crown, Key, Calendar, Building, CreditCard];
  const luxuryIcons = [MapPin, Eye, Award, Users, TrendingUp, Wallet, Compass];
  const pathImages = [pathInvestment, pathRental, pathLuxury, pathReady, pathOffplan, pathCommercial, pathLoan];
  const typeImgs: Record<string, string> = { offplan: typeOffplan, ready: typeReady, luxury: typeLuxury, commercial: typeCommercial };
  const trustIcons = [ShieldCheck, Award, Building2, Landmark, Languages];

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <Header overlay />

      {/* HERO */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] pt-24 lg:pt-28 overflow-hidden flex flex-col justify-between">
        <div className={`absolute inset-0 ${isRtl ? "scale-x-[-1]" : ""}`}>
          {/* Cinematic background — mobile */}
          <img
            src={heroImageMobile}
            alt=""
            aria-hidden="true"
            className="lg:hidden absolute inset-0 h-full w-full object-cover object-right"
          />
          {/* Cinematic background — desktop */}
          <img
            src={heroImage}
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Dark base overlay */}
          <div className="absolute inset-0 bg-[var(--emerald)]/15" />
          {/* Left gradient scrim */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, rgba(8,28,22,0.92) 0%, rgba(8,28,22,0.60) 30%, rgba(8,28,22,0.20) 70%, rgba(8,28,22,0.05) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-24 flex-1 flex items-center w-full">
          <motion.div
            className={`w-[47%] max-w-[11.5rem] min-[380px]:w-[52%] min-[380px]:max-w-[13rem] sm:w-[55%] sm:max-w-none lg:w-auto lg:max-w-2xl ${isRtl ? "text-right me-auto" : ""}`}
            initial={reduce ? false : { opacity: 0, x: isRtl ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 bg-[var(--ivory)]/10 px-3 py-1 text-[11px] uppercase tracking-widest text-[var(--gold)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" /> {t("hero.eyebrow")}
            </div>
            <h1 className="mt-5 font-display text-[clamp(3rem,9vw,4rem)] sm:text-5xl lg:text-6xl font-semibold leading-[1.02] text-[var(--ivory)]">
              {t("hero.title1")}
              <span className="block text-[var(--gold)] italic">{t("hero.title2")}</span>
            </h1>
            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[var(--ivory)]/80">
              {t("hero.sub")}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-semibold text-[var(--gold-foreground)] shadow-luxe hover:opacity-95 transition">
                {t("hero.cta1")} <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
              </Link>
              <a href="#requirement" className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ivory)]/40 bg-transparent px-6 py-3.5 text-sm font-semibold text-[var(--ivory)] hover:bg-[var(--ivory)]/10 transition">
                {t("hero.cta2")}
              </a>
            </div>
            <p className="mt-4 text-xs text-[var(--ivory)]/65">{t("hero.micro")}</p>
          </motion.div>
        </div>

        {/* Trust bar */}
        <div className="relative bg-[var(--ivory)]/5 backdrop-blur border-t border-[var(--ivory)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {trustIcons.map((Icon, i) => (
              <div key={i} className="flex items-center gap-2.5 text-[var(--ivory)]/90">
                <Icon className="h-5 w-5 text-[var(--gold)] shrink-0" />
                <span className="text-xs font-medium leading-tight">{t(`hero.trust.t${i + 1}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RISK */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionEyebrow>{t("risk.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("risk.title")}</h2>
            <p className="mt-4 text-base text-muted-foreground">{t("risk.sub")}</p>
            <p className="mt-4 text-sm text-foreground/70 leading-relaxed">{t("risk.intro")}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {(t("risk.cards", { returnObjects: true }) as any[]).map((c, i) => {
              const Icon = riskIcons[i];
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="group h-full rounded-xl border border-border bg-card p-3.5 shadow-card transition-all hover:-translate-y-1 hover:shadow-luxe sm:rounded-2xl sm:p-5">
                    <Icon className="h-5 w-5 text-destructive sm:h-8 sm:w-8" />
                    <h3 className="mt-3 text-[13px] font-semibold leading-snug text-foreground sm:mt-4 sm:text-sm">{c.t}</h3>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground sm:mt-1.5 sm:text-xs sm:leading-relaxed">{c.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-10 text-center">
            <a href="#paths" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-gold transition">
              {t("risk.cta")} <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
            </a>
            <p className="mt-2 text-xs text-muted-foreground">{t("risk.micro")}</p>
          </Reveal>
        </div>
      </section>

      {/* PATH */}
      <section id="paths" className="py-20 lg:py-28 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionEyebrow>{t("path.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("path.title")}</h2>
            <p className="mt-4 text-base text-muted-foreground">{t("path.sub")}</p>
          </Reveal>
          {/* Mobile: horizontal scroll */}
          <div className="lg:hidden mt-12 flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2">
            {(t("path.cards", { returnObjects: true }) as any[]).map((c, i) => (
              <Reveal key={i} delay={i * 0.04} className="min-w-[78%] sm:min-w-[45%] snap-start shrink-0">
                <div className="group relative rounded-2xl border border-border shadow-card hover:shadow-luxe hover:border-gold/60 transition-all overflow-hidden aspect-[4/3]">
                  <img src={pathImages[i]} alt={c.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/85 via-black/60 to-transparent pt-10 pb-5 px-5">
                    <h3 className="font-display text-base font-semibold text-[var(--ivory)] leading-snug">{c.t}</h3>
                    <p className="mt-1.5 text-xs text-[var(--ivory)]/80 leading-relaxed">{c.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          {/* Desktop: row 1 = 4 cards, row 2 = 3 cards centered */}
          <div className="hidden lg:block mt-12">
            <div className="grid grid-cols-4 gap-6">
              {(t("path.cards", { returnObjects: true }) as any[]).slice(0, 4).map((c, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <div className="group relative rounded-2xl border border-border shadow-card hover:shadow-luxe hover:border-gold/60 transition-all overflow-hidden aspect-[4/3]">
                    <img src={pathImages[i]} alt={c.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/85 via-black/60 to-transparent pt-10 pb-5 px-5">
                      <h3 className="font-display text-lg font-semibold text-[var(--ivory)] leading-snug">{c.t}</h3>
                      <p className="mt-1.5 text-sm text-[var(--ivory)]/80 leading-relaxed">{c.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-6 flex justify-center gap-6">
              {(t("path.cards", { returnObjects: true }) as any[]).slice(4).map((c, i) => (
                <Reveal key={i + 4} delay={(i + 4) * 0.04} className="w-[calc(25%-18px)]">
                  <div className="group relative rounded-2xl border border-border shadow-card hover:shadow-luxe hover:border-gold/60 transition-all overflow-hidden aspect-[4/3]">
                    <img src={pathImages[i + 4]} alt={c.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/85 via-black/60 to-transparent pt-10 pb-5 px-5">
                      <h3 className="font-display text-lg font-semibold text-[var(--ivory)] leading-snug">{c.t}</h3>
                      <p className="mt-1.5 text-sm text-[var(--ivory)]/80 leading-relaxed">{c.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-semibold text-[var(--ivory)] shadow-luxe hover:opacity-95">
              {t("path.cta")} <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
            </Link>
            <p className="mt-3 text-xs text-muted-foreground">{t("path.micro")}</p>
          </Reveal>
        </div>
      </section>

      {/* METHOD */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionEyebrow>{t("method.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("method.title")}</h2>
            <p className="mt-4 text-base text-muted-foreground">{t("method.sub")}</p>
            <p className="mt-3 text-sm text-foreground/70">{t("method.intro")}</p>
          </Reveal>
          <div className="relative mt-10 sm:mt-14">
            <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px z-0" style={{ backgroundColor: '#dea645' }} />
            <div className="grid gap-5 sm:gap-8 lg:grid-cols-4">
              {(t("method.steps", { returnObjects: true }) as any[]).map((s, i) => (
                <Reveal key={i} delay={i * 0.08} className="text-center relative z-10">
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-full gradient-emerald font-display text-lg font-semibold text-[var(--ivory)] shadow-luxe ring-4 ring-background sm:h-14 sm:w-14 sm:text-xl">
                    {i + 1}
                  </div>
                  <h3 className="mt-3.5 font-display text-lg font-semibold sm:mt-5 sm:text-xl">{s.t}</h3>
                  <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground sm:mt-2 sm:text-sm sm:leading-relaxed">{s.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="mt-12 text-center max-w-2xl mx-auto">
            <p className="italic text-foreground/80">{t("method.close")}</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--gold-foreground)] hover:opacity-90 transition">
              {t("method.cta")}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TYPES COMPARISON */}
      <section className="py-20 lg:py-28 bg-emerald text-[var(--ivory)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--gold)]">
              <span className="h-px w-6 bg-[var(--gold)]" /> {t("types.eyebrow")}
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("types.title")}</h2>
            <p className="mt-4 text-[var(--ivory)]/80">{t("types.sub")}</p>
          </Reveal>

          {/* Desktop table */}
          <Reveal className="mt-12 hidden lg:block overflow-hidden rounded-2xl border border-[var(--ivory)]/15 bg-[var(--ivory)]/[0.04]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--ivory)]/[0.06] text-[var(--gold)] text-left">
                  {(t("types.cols", { returnObjects: true }) as string[]).map((c) => (
                    <th key={c} className="px-5 py-4 font-semibold text-xs uppercase tracking-wider">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(t("types.rows", { returnObjects: true }) as any[]).map((r) => (
                  <tr key={r.name} className="border-t border-[var(--ivory)]/10 hover:bg-[var(--ivory)]/[0.04] transition">
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <img src={typeImgs[r.img]} alt={r.name} width={56} height={56} loading="lazy" className="h-14 w-14 rounded-lg object-cover" />
                        <span className="font-display font-semibold text-[var(--ivory)]">{r.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-5 text-[var(--ivory)]/80">{r.best}</td>
                    <td className="px-5 py-5 text-[var(--ivory)]/80">{r.adv}</td>
                    <td className="px-5 py-5 text-[var(--ivory)]/80">{r.risk}</td>
                    <td className="px-5 py-5">
                      <span className="inline-flex rounded-full bg-[var(--gold)]/15 text-[var(--gold)] px-2.5 py-1 text-xs font-semibold">{r.need}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          {/* Mobile cards */}
          <div className="mt-10 grid gap-4 lg:hidden">
            {(t("types.rows", { returnObjects: true }) as any[]).map((r) => (
              <Reveal key={r.name}>
                <div className="rounded-2xl border border-[var(--ivory)]/15 bg-[var(--ivory)]/[0.05] overflow-hidden">
                  <img src={typeImgs[r.img]} alt={r.name} width={800} height={400} loading="lazy" className="h-40 w-full object-cover" />
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-semibold">{r.name}</h3>
                      <span className="rounded-full bg-[var(--gold)]/15 text-[var(--gold)] px-2.5 py-0.5 text-[11px] font-semibold uppercase">{r.need}</span>
                    </div>
                    <div className="text-sm text-[var(--ivory)]/85"><span className="text-[var(--gold)] text-xs uppercase tracking-wider">Best for </span>{r.best}</div>
                    <div className="text-sm text-[var(--ivory)]/85"><span className="text-[var(--gold)] text-xs uppercase tracking-wider">Advantage </span>{r.adv}</div>
                    <div className="text-sm text-[var(--ivory)]/85"><span className="text-[var(--gold)] text-xs uppercase tracking-wider">Risk </span>{r.risk}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center max-w-2xl mx-auto">
            <p className="text-[var(--ivory)]/80 italic">{t("types.close")}</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--gold-foreground)]">
              {t("types.cta")}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* AREA / DEVELOPER */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <Reveal className={isRtl ? "lg:order-2" : ""}>
            <SectionEyebrow>{t("area.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold leading-tight">{t("area.title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("area.body")}</p>
            <ul className="mt-6 space-y-2.5">
              {(t("area.factors", { returnObjects: true }) as string[]).map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check className="h-4 w-4 mt-1 shrink-0 text-emerald" /><span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg border-l-2 border-gold bg-secondary/60 p-4 text-xs text-foreground/70 leading-relaxed">{t("area.proof")}</p>
            <p className="mt-5 italic text-foreground/80">{t("area.close")}</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-semibold text-[var(--ivory)] shadow-luxe">
              {t("area.cta")} <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
            </Link>
          </Reveal>
          <Reveal className={isRtl ? "lg:order-1" : ""}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl border border-gold/30" />
              <img src={areaIntel} alt="Dubai skyline area intelligence" width={1100} height={700} loading="lazy" className={`relative rounded-2xl shadow-luxe object-cover w-full aspect-[4/3] ${isRtl ? "scale-x-[-1]" : ""}`} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* LUXURY */}
      <section className="py-20 lg:py-28 bg-secondary/40 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Top: text left + property card right */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* Left: eyebrow + heading + text */}
            <Reveal>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--gold)]">
                <Gem className="h-3.5 w-3.5" /> {t("luxury.eyebrow")}
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">
                {t("luxury.title")}
              </h2>
              <div className="mt-5 h-px w-12 bg-[var(--gold)]" />
              <p className="mt-5 text-muted-foreground">{t("luxury.sub")}</p>
              <p className="mt-3 text-sm text-foreground/70">{t("luxury.body")}</p>
            </Reveal>

            {/* Right: property card over skyline */}
            <Reveal delay={0.15} className="mt-4 lg:mt-0 relative">
              <div className="absolute -inset-4 -top-10 -right-10 rounded-3xl overflow-hidden pointer-events-none">
                <img src={skyline} alt="" aria-hidden className="h-full w-full object-cover opacity-20" />
              </div>
              <div className="relative rounded-2xl bg-card border border-border shadow-luxe overflow-hidden max-w-sm lg:ml-auto">
                <div className="relative">
                  <img src={typeLuxury} alt="Luxury property" className="w-full h-52 object-cover" />
                  <div className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow text-[var(--gold)]">
                    <Gem className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold">Premium Waterfront Residence</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-[var(--gold)]">Dubai Harbour</p>
                  <div className="mt-4 flex divide-x divide-border border-t border-border pt-4">
                    {[{ Icon: BedDouble, n: "4", l: "Bedrooms" }, { Icon: Bath, n: "5", l: "Bathrooms" }, { Icon: Square, n: "4,350", l: "Sq Ft" }].map(({ Icon, n, l }, i) => (
                      <div key={i} className="flex-1 flex items-center gap-2 px-3 first:pl-0 last:pr-0">
                        <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                        <div>
                          <div className="text-sm font-semibold">{n}</div>
                          <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{l}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Criteria: 7 numbered items */}
          <Reveal className="mt-16">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6">
              {(t("luxury.criteria", { returnObjects: true }) as string[]).map((c, i) => {
                const Icon = luxuryIcons[i];
                return (
                  <div key={i} className="relative text-center">
                    {i < 6 && (
                      <div className="hidden lg:block absolute top-5 left-[55%] right-[-45%] border-t border-dashed border-[var(--gold)]/40" />
                    )}
                    <div className="relative mx-auto h-10 w-10 rounded-full border border-[var(--gold)]/50 bg-card flex items-center justify-center text-xs font-semibold text-[var(--gold)] z-10">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <Icon className="mx-auto mt-3 h-5 w-5 text-[var(--gold)]" />
                    <p className="mt-2 text-xs text-foreground/80 leading-snug">{c}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Quote banner */}
          <Reveal className="mt-12">
            <div className="relative rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/5 p-6 lg:p-8 flex items-center gap-5 overflow-hidden">
              <ShieldCheck className="h-8 w-8 text-[var(--gold)] shrink-0" />
              <div className="h-10 w-px bg-[var(--gold)]/30 shrink-0" />
              <p className="font-display text-base lg:text-lg text-foreground/90 italic leading-relaxed">
                {t("luxury.close")}
              </p>
              <div className="absolute inset-y-0 right-0 w-40 lg:w-56 pointer-events-none overflow-hidden rounded-r-2xl">
                <img src={skyline} alt="" aria-hidden className="h-full w-full object-cover opacity-10" />
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* FINANCING */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionEyebrow>{t("fin.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("fin.title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("fin.sub")}</p>
            <p className="mt-3 text-sm text-foreground/70">{t("fin.body")}</p>
          </Reveal>
          <Reveal className="mt-10 grid sm:grid-cols-2 gap-4">
            {(t("fin.factors", { returnObjects: true }) as string[]).map((f, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card">
                <div className="grid h-9 w-9 place-items-center rounded-md gradient-emerald text-[var(--ivory)] text-xs font-bold">{String(i + 1).padStart(2, "0")}</div>
                <p className="text-sm font-medium text-foreground/90">{f}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-8 rounded-xl border border-emerald/30 bg-emerald/5 p-5">
            <p className="text-sm text-foreground/80 leading-relaxed"><Target className="inline h-4 w-4 text-emerald me-2" />{t("fin.note")}</p>
          </Reveal>
          <Reveal className="mt-8 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-semibold text-[var(--ivory)] shadow-luxe">
              {t("fin.cta")}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PROOF */}
      <section className="py-20 lg:py-28 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionEyebrow>{t("proof.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("proof.title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("proof.sub")}</p>
          </Reveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-3">
              {(t("proof.questions", { returnObjects: true }) as string[]).map((q, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <div className="h-full rounded-xl border border-border bg-card p-4 shadow-card hover:border-emerald/60 transition">
                    <div className="text-xs font-bold text-emerald">Q{i + 1}</div>
                    <p className="mt-1 text-sm text-foreground/85 leading-snug">{q}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="lg:col-span-2">
              <div className="h-full rounded-2xl bg-emerald gradient-emerald text-[var(--ivory)] p-6 shadow-luxe">
                <div className="text-[11px] uppercase tracking-wider text-[var(--gold)]">{t("proof.scenarioTitle")}</div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ivory)]/90">{t("proof.scenario")}</p>
                <p className="mt-6 italic text-[var(--ivory)]/80 text-sm">{t("proof.close")}</p>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-xs font-semibold text-[var(--gold-foreground)]">
                  {t("proof.cta")}
                </Link>
                <p className="mt-3 text-[11px] text-[var(--ivory)]/65">{t("proof.micro")}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="requirement" className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <SectionEyebrow>{t("form.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("form.title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("form.sub")}</p>
          </Reveal>
          <Reveal className="mt-10">
            <LeadForm />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-secondary/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <SectionEyebrow>{t("faq.eyebrow")}</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{t("faq.title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("faq.sub")}</p>
          </Reveal>
          <Reveal className="mt-10 space-y-3">
            {(t("faq.items", { returnObjects: true }) as any[]).map((it, i) => <FaqRow key={i} q={it.q} a={it.a} />)}
          </Reveal>
          <Reveal className="mt-10 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-semibold text-[var(--ivory)] shadow-luxe">
              {t("faq.cta")}
            </Link>
            <p className="mt-3 text-xs text-muted-foreground">{t("faq.micro")}</p>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-emerald gradient-emerald shadow-luxe">
              <img src={skyline} alt="Dubai skyline" width={1280} height={400} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
              <div className="relative grid lg:grid-cols-5 gap-8 items-center p-8 sm:p-10 lg:p-14">
                <div className="lg:col-span-3 text-[var(--ivory)]">
                  <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--gold)]">
                    <span className="h-px w-6 bg-[var(--gold)]" />{t("final.eyebrow")}
                  </div>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight">{t("final.title")}</h2>
                  <p className="mt-4 text-[var(--ivory)]/85">{t("final.body")}</p>
                  <p className="mt-3 text-sm text-[var(--ivory)]/70">{t("final.recap")}</p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href="#requirement" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--gold-foreground)]">
                      {t("final.cta1")}
                    </a>
                    <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ivory)]/40 px-6 py-3 text-sm font-semibold text-[var(--ivory)] hover:bg-[var(--ivory)]/10">
                      <MessageCircle className="h-4 w-4" /> {t("final.cta2")}
                    </a>
                  </div>
                  <p className="mt-3 text-xs text-[var(--ivory)]/60">{t("final.micro")}</p>
                </div>
                <div className="lg:col-span-2 hidden lg:block">
                  <img src={farhad} alt="Farhad Lotfi portrait" width={800} height={1000} loading="lazy" className="rounded-2xl shadow-luxe object-cover w-full aspect-[4/5]" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}

function FaqRow({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border bg-card transition ${open ? "border-gold shadow-card" : "border-border"}`}>
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-start gap-3 justify-between p-5 text-start">
        <span className="font-medium text-foreground/90">{q}</span>
        <ChevronDown className={`h-5 w-5 text-emerald shrink-0 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</div>}
    </div>
  );
}
