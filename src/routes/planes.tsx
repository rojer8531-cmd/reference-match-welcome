import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, Clock3, Layers3, Sparkles, ShieldCheck } from "lucide-react";
import { plans, type ServicePlan } from "@/lib/plans";

export const Route = createFileRoute("/planes")({
  head: () => ({
    meta: [
      { title: "Fluorite/Proxy — Elige tu plan" },
      { name: "description", content: "Elige Fluorite/Proxy: 5 días por $2 USD, 10 días por $5 USD o 30 días por $10 USD." },
      { property: "og:title", content: "Fluorite/Proxy — Elige tu plan" },
      { property: "og:description", content: "Tres duraciones. Elige el tiempo que va contigo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlansPage,
});

function PlansPage() {
  const [selected, setSelected] = useState<ServicePlan | null>(null);
  const icons = [Clock3, Layers3, Sparkles];

  return (
    <main className="plans-scene">
      <div className="plans-ambient" aria-hidden="true" />
      <div className="plans-watermark" aria-hidden="true">Fluorite</div>
      <div className="plans-shell">
        <nav className="plans-nav" aria-label="Navegación de planes">
          <Link to="/" className="plans-back"><ArrowLeft size={16} /> Volver al acceso</Link>
          <span className="plans-nav-note">HECHO PARA TU RITMO</span>
        </nav>

        <header className="plans-header">
          <span className="plans-kicker"><span /> SIMPLE. FLEXIBLE. TUYO.</span>
          <h1>Fluorite<span>/</span>Proxy</h1>
          <h2>Tu tiempo. Tu plan.</h2>
          <p>Tres formas de empezar. Elige la duración que mejor va contigo.</p>
        </header>

        <section className="plans-list" aria-label="Planes disponibles">
          {plans.map((plan, index) => {
            const Icon = icons[index] ?? Clock3;
            const isSelected = selected?.id === plan.id;
            return (
              <article key={plan.id} className={`plan-card plan-card-${index + 1}`} data-selected={isSelected} aria-labelledby={`${plan.id}-title`}>
                <div className="plan-identity">
                  <div className="plan-icon"><Icon size={22} strokeWidth={1.5} /></div>
                  <span className="plan-eyebrow">{plan.eyebrow}</span>
                  <h3 id={`${plan.id}-title`}>{plan.name}</h3>
                  <span className="plan-duration"><Clock3 size={13} /> {plan.durationDays} días de servicio</span>
                </div>
                <div className="plan-copy">
                  <p>{plan.description}</p>
                  <span className="plan-detail"><Check size={14} />{plan.detail}</span>
                </div>
                <div className="plan-action">
                  {plan.durationDays === 30 && <span className="plan-value">MEJOR VALOR</span>}
                  <div className="plan-price"><strong>${plan.amountCents / 100}</strong><span>USD</span></div>
                  <span className="plan-period">por {plan.durationDays} días</span>
                  <button type="button" aria-pressed={isSelected} onClick={() => setSelected(plan)}>
                    Seleccionar {isSelected ? <Check size={16} /> : <ArrowUpRight size={16} />}
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <div className="plans-selection" role="status" aria-live="polite">
          {selected ? <><Check size={17} /><p><strong>{selected.name}: ${selected.amountCents / 100} USD · {selected.durationDays} días.</strong> Plan seleccionado. Los pagos aún no están disponibles; no se ha realizado ningún cobro.</p></> : <><ShieldCheck size={17} /><p>Elige con calma. Seleccionar un plan no realiza ningún cobro.</p></>}
        </div>
        <footer className="plans-footer"><span>iOS & Android</span><span className="plans-footer-dot" /><span>Instalación gratuita</span><span className="plans-footer-dot" /><span>Fluorite/Proxy</span></footer>
      </div>
    </main>
  );
}