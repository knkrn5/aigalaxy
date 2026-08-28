import { z } from "zod";

import { PersonaList, type PersonaKeys } from "../configs/personaConfigs.js";

export class AiValidator {
  private constructor() {}

  public static readonly askAiBodySchema = z
    .object({
      debateId: z.uuid("Invalid debateId").optional(),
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
        .refine(
          (value): value is PersonaKeys =>
            PersonaList.includes(value as PersonaKeys),
          {
            message: "Invalid persona",
          },
        ),

      history: z
        .preprocess((value) => {
          if (!value) {
            return [];
          }

          if (typeof value === "string") {
            try {
              return JSON.parse(value);
            } catch {
              return value;
            }
          }

          return value;
        }, z.array(z.any()))
        .default([]),

      files: z
        .preprocess((value) => {
          if (!value) {
            return [];
          }

          if (typeof value === "string") {
            try {
              return JSON.parse(value);
            } catch {
              return value;
            }
          }

          return value;
        }, z.array(
          z.object({
            originalName: z.string().min(1, "files[].originalName is required"),
            fileName: z.string().min(1, "files[].fileName is required"),
          }),
        ))
        .default([]),
    })
    // .superRefine((data, ctx) => {
    //   if (data.persona !== "titleGenerator" && !data.debateId) {
    //     ctx.addIssue({
    //       code: "custom",
    //       path: ["debateId"],
    //       message: "debateId is required",
    //     });
    //   }
    // });
}