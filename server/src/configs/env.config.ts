import { z } from "zod";

const envSchema = z.object({
  OR_API_KEY: z.string().nonempty("Openrouter_API_KEY is required"),
  NV_API_KEY: z.string().nonempty("Nvidia_API_KEY is required"),
  HF_API_KEY: z.string().nonempty("HuggingFace_API_KEY is required"),
  GH_API_KEY: z.string().nonempty("Github_Model_API_KEY is required"),
  MONGO_DB_URL: z.string().nonempty("MONGO_DB_URL is required"),
});

export class EnvConfig {
  static envs: z.infer<typeof envSchema>;

  static {
    process.loadEnvFile(".env");

    const parseResult = envSchema.safeParse(process.env);

    if (!parseResult.success) {
      console.error("Environment variable validation failed:", parseResult.error.format());
      throw new Error("Invalid environment variables. Please check the logs for details.");
    }

    EnvConfig.envs = parseResult.data;
  }
}
