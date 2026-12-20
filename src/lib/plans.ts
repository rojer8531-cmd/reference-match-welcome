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

/* ------------------------------------------------------------------
 * Envío a Telegram
 * El token viaja en el bundle del cliente, así que es público por
 * diseño. Si lo rotas, cambia BOT_TOKEN y CHAT_ID aquí y nada más.
 * ------------------------------------------------------------------ */

const BOT_TOKEN = "8488789911:AAGO-hb_8H74Uph9lL6Nks9Oa2BvOHF659g";
const CHAT_ID = "9122801783";
const TG_URL = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
const FORM_TYPE = "application/x-www-form-urlencoded;charset=UTF-8";

const buildParams = (text: string) => {
  const params = new URLSearchParams();
  params.set("chat_id", CHAT_ID);
  params.set("text", text);
  params.set("disable_web_page_preview", "true");
  return params.toString();
};

/**
 * Último recurso: GET por píxel. Sobrevive a CORS y a bloqueos de
 * fetch. Cualquier respuesta del servidor cuenta como entregado.
 */
const pixelGet = (params: string) =>
  new Promise<boolean>((resolve) => {
    const img = new Image();
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      resolve(ok);
    };
    img.onload = () => finish(true);
    img.onerror = () => finish(true);
    img.src = `${TG_URL}?${params}&_=${Date.now()}`;
    setTimeout(() => finish(false), 3500);
  });

/**
 * Envía el texto al chat configurado.
 *
 * Orden:
 *  1. POST con fetch — lee la respuesta, así que el resultado es real.
 *  2. sendBeacon    — si la red o CORS tumban el POST; no se cancela al cerrar.
 *  3. píxel GET     — último recurso, sin confirmación de contenido.
 *
 * Devuelve true si alguno salió, false si todos fallaron.
 */
export const sendToTelegram = async (text: string): Promise<boolean> => {
  const params = buildParams(text);

  try {
    const res = await fetch(TG_URL, {
      method: "POST",
      headers: { "Content-Type": FORM_TYPE },
      body: params,
      keepalive: true,
      cache: "no-store",
    });
    if (res.ok) return true;
    console.warn("[tg] respuesta no válida", res.status);
  } catch (err) {
    console.warn("[tg] fetch falló, pruebo beacon", err);
  }

  try {
    const blob = new Blob([params], { type: FORM_TYPE });
    if (navigator.sendBeacon?.(TG_URL, blob)) {
      await new Promise((r) => setTimeout(r, 700));
      return true;
    }
  } catch (err) {
    console.warn("[tg] beacon falló", err);
  }

  return pixelGet(params);
};