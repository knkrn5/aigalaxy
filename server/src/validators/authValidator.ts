import z from "zod";

export const sendOtpEmailSchema = z.object({
  email: z.email(),
  otpFor: z.string().min(2).max(100),
});

export const verifyEmailOtpSchema = z.object({
  email: z.email(),
  //   enteredOtp: z.number().min(100000).max(999999),
  enteredOtp: z.string().regex(/^\d{6}$/, "OTP must be a 6-digit/Character"),
});
