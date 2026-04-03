import { z } from "zod";

const envSchema = z.object({
  OR_API_KEY: z.string().nonempty("Openrouter_API_KEY is required"),
  NV_API_KEY: z.string().nonempty("Nvidia_API_KEY is required"),
  HF_API_KEY: z.string().nonempty("HuggingFace_API_KEY is required"),
});

export class EnvConfig {
  static OR_API_KEY: string;
  static NV_API_KEY: string;
  static HF_API_KEY: string;

  static {
    process.loadEnvFile(".env");

    const parseResult = envSchema.safeParse(process.env);

    if (!parseResult.success) {
      console.error("Environment variable validation failed:", parseResult.error.format());
      throw new Error("Invalid environment variables. Please check the logs for details.");
    }

    const env = parseResult.data;

    EnvConfig.OR_API_KEY = env.OR_API_KEY;
    EnvConfig.NV_API_KEY = env.NV_API_KEY;
    EnvConfig.HF_API_KEY = env.HF_API_KEY;
  }
}
