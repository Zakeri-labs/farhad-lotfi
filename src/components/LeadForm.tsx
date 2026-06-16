import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Send, CheckCircle2 } from "lucide-react";

export function LeadForm() {
  const { t } = useTranslation();
  const [done, setDone] = useState(false);
  const f = t("form.fields", { returnObjects: true }) as any;

  if (done) {
    return (
      <div className="rounded-2xl border border-gold/40 bg-card p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald" />
        <p className="mt-4 text-base text-foreground/90 leading-relaxed">{t("form.success")}</p>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  const input =
    "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/15 transition";
  const label = "block text-xs font-medium uppercase tracking-wider text-foreground/70 mb-1.5";

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={label}>{f.name}</label>
          <input required className={input} placeholder={f.name} />
        </div>
        <div>
          <label className={label}>{f.whatsapp}</label>
          <input required className={input} placeholder="+971 ..." />
        </div>
        <div>
          <label className={label}>{f.location}</label>
          <input className={input} placeholder={f.location} />
        </div>
        <div>
          <label className={label}>{f.goal}</label>
          <select className={input} defaultValue="">
            <option value="" disabled>—</option>
            {f.goalOpts.map((o: string) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>{f.budget}</label>
          <select className={input} defaultValue="">
            <option value="" disabled>—</option>
            {f.budgetOpts.map((o: string) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>{f.timeline}</label>
          <select className={input} defaultValue="">
            <option value="" disabled>—</option>
            {f.timelineOpts.map((o: string) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>{f.interest}</label>
          <select className={input} defaultValue="">
            <option value="" disabled>—</option>
            {f.interestOpts.map((o: string) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>{f.finance}</label>
          <select className={input} defaultValue="">
            <option value="" disabled>—</option>
            {f.financeOpts.map((o: string) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>{f.language}</label>
          <select className={input} defaultValue="">
            <option value="" disabled>—</option>
            {f.languageOpts.map((o: string) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label}>{f.message}</label>
          <textarea rows={4} className={input} placeholder={f.messagePh} />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-emerald px-6 py-3.5 text-sm font-semibold text-[var(--ivory)] shadow-luxe transition hover:opacity-95"
      >
        <Send className="h-4 w-4" /> {t("form.submit")}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">{t("form.micro")}</p>
    </form>
  );
}
