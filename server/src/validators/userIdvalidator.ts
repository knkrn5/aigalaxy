import z from "zod";

export class UserIdValidator {
  private constructor() {}

  /** A canonical MongoDB ObjectId: 24 hexadecimal characters. */
  public static readonly mongoObjectIdSchema = z
    .string()
    .regex(/^[a-f\d]{24}$/i, "userId must be a valid MongoDB ObjectId");

  public static readonly userIdSchema = z.object({
    userId: this.mongoObjectIdSchema,
  });
}
