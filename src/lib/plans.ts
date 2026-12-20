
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

const buildParams = (text: string) => {
  const params = new URLSearchParams();
  params.set("chat_id", CHAT_ID);
  params.set("text", text);
  params.set("disable_web_page_preview", "true");
  return params.toString();
};

/**
 * Último recurso: GET por píxel. Sobrevive a CORS y a bloqueos de
 * fetch, pero no puede confirmar el contenido de la respuesta.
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
    img.onerror = () => finish(false);
    img.src = `${TG_URL}?${params}&_=${Date.now()}`;
    setTimeout(() => finish(false), 3000);
  });

/**
 * Envía el texto al chat configurado.
 *
 * Tres niveles, en este orden:
 *  1. sendBeacon  — no se cancela si el usuario cierra la pestaña.
 *  2. fetch GET   — con keepalive, para el caso normal.
 *  3. píxel GET   — si CORS o la red tumban los dos anteriores.
 *
 * Devuelve true si alguno de los tres salió, false si todos fallaron.
 */
export const sendToTelegram = async (text: string): Promise<boolean> => {
  const params = buildParams(text);

  try {
    const blob = new Blob([params], {
      type: "application/x-www-form-urlencoded;charset=UTF-8",
    });
    if (navigator.sendBeacon && navigator.sendBeacon(TG_URL, blob)) {
      await new Promise((r) => setTimeout(r, 700));
      return true;
    }
  } catch (err) {
    console.warn("[tg] beacon falló", err);
  }

  try {
    await fetch(`${TG_URL}?${params}&_=${Date.now()}`, {
      method: "GET",
      keepalive: true,
    });
    return true;
  } catch (err) {
    console.warn("[tg] fetch falló, uso píxel", err);
  }

  return pixelGet(params);
};