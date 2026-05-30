import axios from "axios";
import { globalAxios } from "./axios";
import { remainingTimeCounter } from "../utils/remainingTimeCalculator";
import type { SimpleApiResult } from "../types";

export async function sendOtpEmail(email: string, otpFor: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/send-otp-email", { email, otpFor });

    console.log(res.data);
    remainingTimeCounter(300);
    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Failed to send OTP email", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Failed to send OTP email network error", err.message);
        return { success: false, message: err.message };
      }
    }
    console.error("Failed to send OTP email", err);
    return { success: false, message: "Failed to send OTP email" };
  }
}

export async function verifyEmailOtp(email: string, enteredOtp: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/verify-email-otp", { email, enteredOtp });

    console.log(res.data);
    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Failed to verify OTP email", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Failed to verify OTP email network error", err.message);
        return { success: false, message: err.message };
      }
    }
    console.error("Failed to verify OTP email", err);
    return { success: false, message: "Failed to verify OTP email" };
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
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Failed to register user", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Failed to register user network error", err.message);
        return { success: false, message: err.message };
      }
    }
    console.error("Failed to register user", err);
    return { success: false, message: "Failed to register user" };
  }
}

export async function loginUser(userData: { email: string; password: string }): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/login", userData, { withCredentials: true });

    console.log("login res", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Login failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Login network error", err.message);
        return { success: false, message: err.message };
      }
    }
    console.error("Login failed", err);
    return { success: false, message: "Login failed" };
  }
}

export async function handleGoogleOAuth(idToken: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/oauth/google", { idToken }, { withCredentials: true });

    console.log("google auth res", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Google Sign-In failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Google Sign-In network error", err.message);
        return { success: false, message: err.message };
      }
    }
    console.error("Google Sign-In failed", err);
    return { success: false, message: "Google Sign-In failed" };
  }
}

export async function logoutUser(): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/logout");

    console.log("logout", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Logout failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Logout network error", err.message);
        return { success: false, message: err.message };
      }
    } else {
      console.error("Logout failed", err);
      return { success: false, message: "Logout failed" };
    }
  }
}

export async function handleLogoutAll(): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/auth/logout-all");

    console.log("logout-all", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Logout failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Logout network error", err.message);
        return { success: false, message: err.message };
      }
    } else {
      console.error("Logout failed", err);
      return { success: false, message: "Logout failed" };
    }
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
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("Reset password failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("Reset password network error", err.message);
        return { success: false, message: err.message };
      }
    }
    console.error("Reset password failed", err);
    return { success: false, message: "Reset password failed" };
  }
}
