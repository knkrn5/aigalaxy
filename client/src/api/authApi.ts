import { globalAxios } from "./axiosInterceptor";
import { remainingTimeCounter } from "../utils/remainingTimeCalculator";
import type { SimpleApiResult } from "../types";
import { errorHandler } from "../utils/errorHandler";

export async function sendOtpEmail(email: string, otpFor: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/send-otp-email", { email, otpFor });

    console.log(res.data);
    remainingTimeCounter(300);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to send OTP email");
  }
}

export async function verifyEmailOtp(email: string, enteredOtp: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/verify-email-otp", { email, enteredOtp });

    console.log(res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to verify OTP");
  }
}

export async function registerUser(userData: {
  firstName: string;
  lastName: string;
  email: string;
  otp: string;
  password: string;
}): Promise<SimpleApiResult> {
  try {
    console.log("Register:", userData);
    const res = await globalAxios.post("/auth/register", userData);

    console.log(await res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Registration failed");
  }
}

export async function loginUser(userData: { email: string; password: string }): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/login", userData, { withCredentials: true });

    console.log("login res", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Login failed");
  }
}

export async function handleGoogleOAuth(idToken: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/oauth/google", { idToken }, { withCredentials: true });

    console.log("google auth res", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Google OAuth failed");
  }
}

export async function logoutUser(): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/logout");

    console.log("logout", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Logout failed");
  }
}

export async function handleLogoutAll(): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/logout-all");

    console.log("logout-all", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Logout all sessions failed");
  }
}

export async function resetPassword(resetPasswordData: {
  email: string;
  enteredOtp: string;
  newPassword: string;
}): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/reset-password", resetPasswordData);

    console.log("reset password", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Password reset failed");
  }
}
