import z from "zod";

export class PgValidator {
  private constructor() {}

  public static validateCreateSubRequest(body: unknown) {
    const schema = z.object({
      planName: z.enum(["basic_monthly", "plus_monthly", "basic_yearly", "plus_yearly"]),
    });
    
    return schema.parse(body);
  }
}
