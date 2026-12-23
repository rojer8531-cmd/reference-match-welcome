import { createServerFn } from "@tanstack/react-start";
import { needsSchema } from "./plan-recommendation";

export const recommendPlan = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => needsSchema.parse(input))
  .handler(async ({ data }) => {
    const { recommend } = await import("./plan-recommendation.server");
    return recommend(data.needs);
  });
