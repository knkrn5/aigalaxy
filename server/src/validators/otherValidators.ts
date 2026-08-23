import z from "zod";

export class OtherValidators {
  private constructor() {}

  public static readonly deviceFingerprintSchema = z.string().regex(/^[a-f0-9]{32}$/, {
    message: "Invalid Device fingerprint format",
  });
}
