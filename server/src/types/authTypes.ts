import type z from "zod";
import { AuthValidator } from "../validators/authValidator.js";

type CredentialAuth = {
  oauth: false;
  email: string;
  password: string;
};

type OAuthAuth = {
  oauth: true;
  email: string;
  password?: never;
};

export type LoginData = CredentialAuth | OAuthAuth;

/* export interface RegisterUserData {
  firstName: string;
  lastName?: string;
  email: string;
  otp: string;
  password: string;
  
} */

export type RegisterUserData = z.infer<typeof AuthValidator.RegisterSchema>;
