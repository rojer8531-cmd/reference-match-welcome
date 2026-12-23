export const plans = [
  {
    id: "fluorite-5-days",
    name: "Esencial",
    amountCents: 200,
    durationDays: 5,
    currency: "usd",
    stripePriceId: null,
    eyebrow: "TU PRIMER PASO",
    description: "Una estancia corta, a tu ritmo. Cinco días para empezar con Fluorite/Proxy sin elegir un período largo.",
    detail: "Un comienzo sencillo",
  },
  {
    id: "fluorite-10-days",
    name: "Extendido",
    amountCents: 500,
    durationDays: 10,
    currency: "usd",
    stripePriceId: null,
    eyebrow: "MÁS TIEMPO PARA TI",
    description: "Dale más espacio a tu experiencia. Diez días de servicio para quienes prefieren un período intermedio.",
    detail: "El punto de equilibrio",
  },
  {
    id: "fluorite-30-days",
    name: "Completo",
    amountCents: 1000,
    durationDays: 30,
    currency: "usd",
    stripePriceId: null,
    eyebrow: "TU PLAN A LARGO PLAZO",
    description: "Piensa más allá de unos días. Elige treinta días de Fluorite/Proxy y el menor precio diario de los tres planes.",
    detail: "Más días, mejor valor",
  },
] as const;

export type ServicePlan = (typeof plans)[number];

