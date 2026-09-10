import type z from "zod";
import { AuthValidator } from "../validators/authValidator.js";

export type LoginData = z.infer<typeof AuthValidator.loginSchema>;

export type RegisterUserData = z.infer<typeof AuthValidator.RegisterSchema>;

export type RoleType =  "guest" | "user" | "manager" | "admin" | "owner";