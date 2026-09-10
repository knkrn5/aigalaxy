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

  public static readonly RegisterSchema = z.object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().nullable().default(null),
    email: z.email("Invalid email address"),
    otp: z.string().trim().min(1, "OTP is required"),
    password: z.string().min(1, "Password is required"),
  });

  public static readonly credentialLoginSchema = z.object({
    oauth: z.literal(false),
    email: z.email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
  });

  public static readonly oauthLoginSchema = z.object({
    oauth: z.literal(true),
    email: z.email("Invalid email address"),
    password: z.never().optional(),
  });

  public static readonly loginSchema = z.discriminatedUnion("oauth", [
    this.credentialLoginSchema,
    this.oauthLoginSchema,
  ]);
}
