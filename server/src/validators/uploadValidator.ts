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

  public static readonly putPresignUrlSchema = z.object({
    objectKey: z.string().min(1, "objectKey is required"),
    contentType: z.string().min(1, "contentType is required"),
    contentLength: z.string().regex(/^\d+$/, "contentLength must contain only numbers").transform(Number),
  });

  public static readonly deleteObjectSchema = z.object({
    objectKey: z.string().min(1, "objectKey is required"),
  });
}
