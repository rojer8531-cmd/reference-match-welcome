import { useState, useRef, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import { Sparkles } from "lucide-react";
import { recommendPlan } from "@/lib/plan-recommendation.functions";
import { needsSchema } from "@/lib/plan-recommendation";
import { plans } from "@/lib/plans";

export function PlanRecommender() {
  const [needs, setNeeds] = useState("");
  const [validation, setValidation] = useState("");
  const inFlight = useRef(false);
  const call = useServerFn(recommendPlan);
  const mutation = useMutation({ mutationFn: call, retry: false });
  const result = mutation.data?.recommendation;
  const plan = plans.find((item) => item.id === result?.planId);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (inFlight.current) return;
    const parsed = needsSchema.safeParse({ needs });
    if (!parsed.success) { setValidation(parsed.error.issues[0]?.message ?? "Revisa tu descripción."); return; }
    setValidation("");
    inFlight.current = true;
    try { await mutation.mutateAsync({ data: parsed.data }); } catch { /* mutation renders safe error */ }
    finally { inFlight.current = false; }
  }
  return <section className="plan-advisor" aria-labelledby="advisor-title">
    <div className="advisor-heading"><Sparkles size={20} /><span>ASESOR CON IA</span></div>
    <h2 id="advisor-title">Encuentra el plan que va contigo</h2>
    <p>Cuéntanos cuánto tiempo lo necesitas y tu presupuesto. La IA compara los tres planes para orientarte.</p>
    <form onSubmit={submit}>
      <label htmlFor="plan-needs">Describe tus necesidades de uso</label>
      <textarea id="plan-needs" value={needs} onChange={(event) => setNeeds(event.target.value)}
        placeholder="Por ejemplo: quiero probarlo durante cinco días y gastar como máximo $2 USD."
        minLength={10} maxLength={1200} required disabled={mutation.isPending} aria-describedby="advisor-note" />
      <p id="advisor-note" className="advisor-note">Tu descripción se envía a AI Gateway al solicitar la recomendación. No incluyas contraseñas ni datos de tarjeta.</p>
      <button className="advisor-submit" type="submit" disabled={mutation.isPending}>
        <Sparkles size={15} />{mutation.isPending ? "Analizando tus necesidades…" : "Recomendar mi plan"}
      </button>
    </form>
    {mutation.isPending && <p role="status">Comparando duración, presupuesto y tus necesidades…</p>}
    {(validation || mutation.data?.error || mutation.isError) && <p role="alert">{validation || mutation.data?.error || "No pudimos conectar con la IA. Tu descripción sigue aquí."}</p>}
    {result && plan && !mutation.isPending && <div className="advisor-result" role="status">
      <span className="advisor-heading">TU RECOMENDACIÓN</span>
      <h3>{plan.name} · ${plan.amountCents / 100} USD · {plan.durationDays} días</h3>
      <ReactMarkdown>{result.explanation}</ReactMarkdown>
      <p className="advisor-note">Orientación de IA, no una compra ni una activación. La decisión final es tuya.</p>
    </div>}
  </section>;
}
