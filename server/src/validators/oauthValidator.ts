import { z } from "zod";

export class OauthValidator {
    private constructor() {}

    public static readonly googleOauthSchema = z.object({
        code: z.string().min(1, "code is required"),
        redirectUri: z.string().min(1, "redirectUri is required"),
    });
}