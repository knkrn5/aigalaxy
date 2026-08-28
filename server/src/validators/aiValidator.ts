import { z } from "zod";
import { PersonaList, type PersonaKeys } from "../configs/personaConfigs.js";

const askAiBodySchema = z.object({
  debateId: z.uuid("debateId is required"),
  llm: z.string().min(1, "llm name is required"),
  topic: z.string().min(1, "question is required"),
  stream: z
    .preprocess((value) => {
      if (value === undefined || value === null || value === "") {
        return true;
      }
      if (typeof value === "boolean") {
        return value;
      }
      if (typeof value === "string") {
        const lowered = value.trim().toLowerCase();
        if (lowered === "true") {
          return true;
        }
        if (lowered === "false") {
          return false;
        }
      }
      return value;
    }, z.boolean())
    .default(true),
  persona: z
    .string()
    .min(1)
    .default("default")
    .refine((value): value is PersonaKeys => PersonaList.includes(value as PersonaKeys), {
      message: "Invalid persona",
    }),
  history: z
    .preprocess((value) => {
      if (!value) {
        return [];
      }
      if (typeof value === "string") {
        try {
          const parsed = JSON.parse(value);
          return parsed;
        } catch {
          return value;
        }
      }
      return value;
    }, z.array(z.any()))
    .default([]),
  files: z
    .preprocess(
      (value) => {
        if (!value) {
          return [];
        }
        if (typeof value === "string") {
          try {
            const parsed = JSON.parse(value);
            return parsed;
          } catch {
            return value;
          }
        }
        return value;
      },
      z.array(
        z.object({
          originalName: z.string().min(1, "files[].originalName is required"),
          fileName: z.string().min(1, "files[].fileName is required"),
        }),
      ),
    )
    .default([]),
});

export type AskAiBody = z.infer<typeof askAiBodySchema>;

export function validateAskAiBody(body: unknown): AskAiBody {
  const parseResult = askAiBodySchema.safeParse(body);

  if (!parseResult.success) {
    // throw new AppError({
    // 	statusCode: 400,
    // 	message: parseResult.error.issues[0]?.message ?? "Invalid request body",
    // 	cause: parseResult.error,
    // 	extraDetails: {
    // 		issues: parseResult.error.issues,
    // 	},
    // });

    throw parseResult.error;
  }

  return parseResult.data;
}
