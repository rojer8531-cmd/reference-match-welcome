import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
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

  return (
    <main className="plans-scene">
      <div className="plans-ambient" aria-hidden="true" />
      <div className="plans-shell">
        <nav className="plans-nav" aria-label="Navegación de planes">
          <Link to="/" className="plans-back"><ArrowLeft size={16} /> Volver al acceso</Link>
          <span className="plans-nav-note">Fluorite/Proxy</span>
        </nav>

        <header className="plans-header">
          <h1>Fluorite<span>/Proxy</span></h1>
        </header>

        <section className="plans-list" aria-label="Planes disponibles">
          {plans.map((plan, index) => {
            const isSelected = selected?.id === plan.id;
            return (
              <article key={plan.id} className={`plan-card plan-card-${index + 1}`} data-selected={isSelected} aria-labelledby={`${plan.id}-title`}>
                <div className="plan-identity">
                  <div className="plan-price"><strong>${plan.amountCents / 100}</strong><span>USD</span></div>
                  <h3 id={`${plan.id}-title`}>{plan.name} · {plan.durationDays} días</h3>
                </div>
                <div className="plan-copy">
                  <p>{plan.description}</p>
                  <ul className="plan-features">
                    {[`${plan.durationDays} días de servicio`, "Instalación gratuita", "Compatible con iOS y Android", "Servicio siempre actualizado", plan.detail].map((feature) => (
                      <li key={feature}><span><Check size={11} strokeWidth={1.8} /></span>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="plan-action">
                  <button type="button" aria-pressed={isSelected} onClick={() => setSelected(plan)}>
                    Seleccionar {isSelected && <Check size={14} />}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
        <p className="plans-swipe">Desliza para explorar los tres planes <span aria-hidden="true">↔</span></p>

        <div className="plans-selection" role="status" aria-live="polite">
          {selected ? <><Check size={17} /><p><strong>{selected.name}: ${selected.amountCents / 100} USD · {selected.durationDays} días.</strong> Plan seleccionado. Los pagos aún no están disponibles; no se ha realizado ningún cobro.</p></> : <><ShieldCheck size={17} /><p>Elige con calma. Seleccionar un plan no realiza ningún cobro.</p></>}
        </div>
        <footer className="plans-footer"><span>iOS & Android</span><span className="plans-footer-dot" /><span>Instalación gratuita</span><span className="plans-footer-dot" /><span>Fluorite/Proxy</span></footer>
      </div>
    </main>
  );
}