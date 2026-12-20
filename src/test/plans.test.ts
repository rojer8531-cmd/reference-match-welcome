import { describe, expect, it } from "vitest";
import { plans } from "@/lib/plans";

describe("Planes Fluorite/Proxy", () => {
  it.each([
    ["fluorite-5-days", 200, 5],
    ["fluorite-10-days", 500, 10],
    ["fluorite-30-days", 1000, 30],
  ])("mantiene el precio y duración de %s", (id, cents, days) => {
    const plan = plans.find((item) => item.id === id);
    expect(plan?.amountCents).toBe(cents);
    expect(plan?.durationDays).toBe(days);
    expect(plan?.currency).toBe("usd");
  });

  it("no tiene precios de Stripe inventados", () => {
    expect(plans).toHaveLength(3);
    expect(plans.every((plan) => plan.stripePriceId === null)).toBe(true);
  });
});