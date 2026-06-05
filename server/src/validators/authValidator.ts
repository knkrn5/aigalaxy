import z from "zod";

export class AuthValidator {
  private constructor() {}

  public static readonly sendOtpEmailSchema = z.object({
    email: z.email(),
    otpFor: z.string().min(2).max(100),
  });

  public static readonly verifyEmailOtpSchema = z.object({
    email: z.email(),
    enteredOtp: z.string().regex(/^\d{6}$/, "OTP must be a 6-digit"),
  });

  public static readonly loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, {
      message: "Password is required",
    }),
  });
}
