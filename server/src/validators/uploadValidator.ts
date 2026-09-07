import z from "zod";

export class UploadValidator {
  private constructor() {}

  public static readonly getPresignUrlSchema = z.object({
    objectKey: z.string().min(1, "objectKey is required"),
    download: z
      .enum(["true", "false"])
      .optional()
      .transform((val) => val === "true"),
  });
}
