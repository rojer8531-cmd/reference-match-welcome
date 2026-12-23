import { generateEmbeddings, streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { plans } from "./plans";
import { cosineSimilarity, recommendationInstructions, recommendationSchema } from "./plan-recommendation";

export async function recommend(needs: string) {
  try {
    // Embed the catalog and the query with the same native vector size.
    const embeddings = await generateEmbeddings({ model: "google/gemini-embedding-2", input: [
      ...plans.map((plan) => `${plan.name}: ${plan.durationDays} días por ${plan.amountCents / 100} USD. ${plan.description}`), needs,
    ] });
    const query = embeddings.data.find((item) => item.index === plans.length)?.embedding;
    if (!Array.isArray(query)) throw new Error("Missing query embedding");
    const ranking = plans.map((plan, index) => {
      const vector = embeddings.data.find((item) => item.index === index)?.embedding;
      if (!Array.isArray(vector)) throw new Error("Missing catalog embedding");
      return { id: plan.id, similarity: cosineSimilarity(query, vector) };
    }).sort((a, b) => b.similarity - a.similarity);
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: recommendationInstructions,
      input: [{ role: "user", content: JSON.stringify({ needs, semanticMatches: ranking }) }],
      text: { format: { type: "json_schema", name: "plan_recommendation", strict: true,
        schema: { type: "object", properties: {
          planId: { type: "string", enum: plans.map((plan) => plan.id) },
          explanation: { type: "string" },
        }, required: ["planId", "explanation"], additionalProperties: false },
      } },
    });
    let output = "";
    let completed = false;
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") output += event.delta;
      if (event.type === "response.refusal.delta") throw new Error("Model declined request");
      if (event.type === "response.completed") completed = true;
    }
    if (!completed) throw new Error("Incomplete recommendation");
    return { recommendation: recommendationSchema.parse(JSON.parse(output)), error: null };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("Plan recommendation failed", { code: error.code, status: error.httpStatus, ids: error.ids, outcome: error.outcome });
      const message = error.httpStatus === 402 ? "La IA no tiene créditos disponibles. Puedes elegir un plan manualmente."
        : error.httpStatus === 403 ? "La IA no está disponible por la configuración de acceso. Puedes elegir manualmente."
        : error.httpStatus === 429 ? "La IA está ocupada. Inténtalo más tarde o elige un plan manualmente."
        : "No se pudo completar la recomendación. Conservamos tu texto; puedes elegir manualmente.";
      return { recommendation: null, error: message };
    }
    console.error("Invalid plan recommendation");
    return { recommendation: null, error: "No se pudo completar la recomendación. Conservamos tu texto; puedes elegir manualmente." };
  }
}
