import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { plans, type ServicePlan } from "@/lib/plans";
import { coverUrl, siteDescription } from "@/lib/site-media";

export const Route = createFileRoute("/planes")({
  head: () => ({ meta: [
    { title: "Fluorite/Proxy — Elige tu plan" },
    { name: "description", content: siteDescription },
    { property: "og:title", content: "Fluorite/Proxy — Elige tu plan" },
    { property: "og:description", content: siteDescription },
    { property: "og:type", content: "website" },
    { property: "og:image", content: coverUrl },
    { name: "twitter:image", content: coverUrl },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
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
              <article
                key={plan.id}
                className={`plan-card plan-card-${index + 1}`}
                data-selected={isSelected}
                aria-labelledby={`${plan.id}-title`}
              >
                <div className="plan-identity">
                  <span className="plan-eyebrow">{plan.eyebrow}</span>
                  <div className="plan-price"><strong>${plan.amountCents / 100}</strong><span>USD</span></div>
                  <h2 id={`${plan.id}-title`}>{plan.name} · {plan.durationDays} días</h2>
                </div>
                <div className="plan-copy">
                  <p>{plan.description}</p>
                  <ul className="plan-features">
                    {[`${plan.durationDays} días de servicio`, "Instalación gratuita", "Compatible con iOS y Android", "Servicio siempre actualizado", plan.detail].map((feature) => (
                      <li key={feature}>
                        <span className="plan-feature-icon" aria-hidden="true"><Check size={11} strokeWidth={2.5} /></span>
                        <span className="plan-feature-text">{feature}</span>
                      </li>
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

        {selected && <p className="plans-selection" role="status">Plan {selected.name} seleccionado · ${selected.amountCents / 100} USD por {selected.durationDays} días. No se ha realizado ningún cobro. Stripe aún no está conectado.</p>}
        <footer className="plans-footer"><span>iOS & Android</span><span className="plans-footer-dot" /><span>Instalación gratuita</span><span className="plans-footer-dot" /><span>Fluorite/Proxy</span></footer>
      </div>

    </main>
  );
}
