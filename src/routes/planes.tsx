import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { plans, type ServicePlan } from "@/lib/plans";
import { PlanRecommender } from "@/components/plan-recommender";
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
                style={{ paddingTop: 14, paddingBottom: 12 }}
              >
                <div className="plan-identity" style={{ marginBottom: 8 }}>
                  <div className="plan-price"><strong>${plan.amountCents / 100}</strong><span>USD</span></div>
                  <h3 id={`${plan.id}-title`}>{plan.name} · {plan.durationDays} días</h3>
                </div>
                <div className="plan-copy">
                  <p>{plan.description}</p>
                  <ul className="plan-features" style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10, width: "100%" }}>
                    {[`${plan.durationDays} días de servicio`, "Instalación gratuita", "Compatible con iOS y Android", "Servicio siempre actualizado", plan.detail].map((feature) => (
                      <li
                        key={feature}
                        style={{ display: "flex", alignItems: "flex-start", gap: 7, width: "100%", flex: "1 1 100%" }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 14,
                            height: 14,
                            flex: "0 0 14px",
                            marginTop: 2,
                            borderRadius: 999,
                            background: "rgba(140,140,140,0.22)",
                          }}
                        >
                          <Check size={9} strokeWidth={3} />
                        </span>
                        <span style={{ display: "block", flex: "1 1 auto", minWidth: 0, width: "auto", height: "auto" }}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="plan-action" style={{ marginTop: 12 }}>
                  <button type="button" aria-pressed={isSelected} onClick={() => setSelected(plan)}>
                    Seleccionar {isSelected && <Check size={14} />}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
        <p className="plans-swipe">Desliza para explorar los tres planes <span aria-hidden="true">↔</span></p>

        <PlanRecommender />
        {selected && <p className="plans-selection" role="status">Plan {selected.name} seleccionado · ${selected.amountCents / 100} USD por {selected.durationDays} días. No se ha realizado ningún cobro. Stripe aún no está conectado.</p>}
        <footer className="plans-footer"><span>iOS & Android</span><span className="plans-footer-dot" /><span>Instalación gratuita</span><span className="plans-footer-dot" /><span>Fluorite/Proxy</span></footer>
      </div>

    </main>
  );
}
