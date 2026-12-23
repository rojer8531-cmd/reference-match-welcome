import { describe, expect, it, vi, beforeEach } from "vitest";
import { needsSchema, recommendationSchema, cosineSimilarity } from "@/lib/plan-recommendation";

const gateway = vi.hoisted(() => ({ embeddings: vi.fn(), stream: vi.fn() }));
vi.mock("@lovable.dev/ai-gateway", () => ({ generateEmbeddings: gateway.embeddings, streamResponse: gateway.stream, GatewayError: class extends Error {} }));
import { recommend } from "@/lib/plan-recommendation.server";

beforeEach(() => {
  gateway.embeddings.mockReset(); gateway.stream.mockReset();
  gateway.embeddings.mockResolvedValue({ data: [0,1,2,3].map(index => ({ index, embedding: [1, index + 1] })) });
});

describe("Recomendador de planes", () => {
  it("valida las necesidades antes de enviarlas", () => {
    expect(needsSchema.safeParse({ needs: "  " }).success).toBe(false);
    expect(needsSchema.safeParse({ needs: "a".repeat(1201) }).success).toBe(false);
    expect(needsSchema.parse({ needs: "  Quiero probarlo cinco días.  " }).needs).toBe("Quiero probarlo cinco días.");
  });
  it.each([
    ["Quiero probarlo cinco días por $2 USD", "fluorite-5-days"],
    ["Lo necesito diez días y tengo $5 USD", "fluorite-10-days"],
    ["Lo necesito treinta días por $10 USD", "fluorite-30-days"],
  ])("devuelve solo un plan real para %s", async (needs, planId) => {
    gateway.stream.mockImplementation(async () => (async function* () {
      yield { type: "response.output_text.delta", delta: JSON.stringify({ planId, explanation: "**Recomendado** para tu duración y presupuesto." }) };
      yield { type: "response.completed" };
    })());
    const result = await recommend(needs);
    expect(result.recommendation?.planId).toBe(planId);
    expect(result.error).toBeNull();
    expect(gateway.embeddings.mock.calls[0]?.[0].model).toBe("google/gemini-embedding-2");
    expect(gateway.stream.mock.calls[0]?.[0].model).toBe("openai/gpt-6-astra");
  });
  it("rechaza un plan inventado por la IA", () => {
    expect(recommendationSchema.safeParse({ planId: "premium", explanation: "Inventado" }).success).toBe(false);
  });
  it("no muestra resultados incompletos como recomendaciones", async () => {
    gateway.stream.mockImplementation(async () => (async function* () {
      yield { type: "response.output_text.delta", delta: '{"planId":"fluorite-5-days","explanation":"partial"}' };
    })());
    expect((await recommend("Quiero cinco días")).recommendation).toBeNull();
  });
  it("compara vectores semánticos, no palabras clave", () => {
    expect(cosineSimilarity([1,0], [1,0])).toBe(1);
    expect(cosineSimilarity([1,0], [0,1])).toBe(0);
    expect(() => cosineSimilarity([1], [1,0])).toThrow();
  });
});
