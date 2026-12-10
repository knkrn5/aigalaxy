import { z } from "zod";

const envSchema = z.object({
  PORT: z
    .string()
    .regex(/^\d+$/, "PORT must contain only numbers")
    .transform(Number)
    .pipe(z.number().int().min(1).max(65535))
    .default(3000),
  ALLOWED_DOMAIN: z
    .string()
    .nonempty("ALLOWED_DOMAIN is required")
    .transform((str) => str.split(",").map((domain) => domain.trim())),
  NODE_ENV: z.enum(["dev", "stag", "prod"]).default("dev"),
  TOKEN_SECRET: z.string().nonempty("TOKEN_SECRET is required"),

  MAX_SESSIONS_PER_USER: z
    .string()
    .nonempty("MAX_SESSIONS_PER_USER is required")
    .transform((str) => Number.parseInt(str, 10)),
  SESSION_EXPIRATION: z
    .string()
    .nonempty("SESSION_EXPIRATION is required")
    .transform((str) => Number.parseInt(str, 10))
    .default(24 * 60 * 60), // 24 hours in seconds

  OR_API_KEY: z.string().nonempty("Openrouter_API_KEY is required"),
  NV_API_KEY: z.string().nonempty("Nvidia_API_KEY is required"),
  HF_API_KEY: z.string().nonempty("HuggingFace_API_KEY is required"),
  GH_API_KEY: z.string().nonempty("Github_Model_API_KEY is required"),

  MONGO_DB_URL: z.string().nonempty("MONGO_DB_URL is required"),
  MONGO_DB_NAME: z.string().nonempty("MONGO_DB_NAME is required"),

  REDIS_URL: z.string().nonempty("REDIS_URL is required"),

  GOOGLE_OAUTH_CLIENT_ID: z.string().nonempty("GOOGLE_OAUTH_CLIENT_ID is required"),

  EMAIL_HOST: z.string().nonempty("EMAIL_HOST is required"),
  EMAIL_PORT: z.string().nonempty("EMAIL_PORT is required"),
  EMAIL_FROM: z.string().nonempty("EMAIL_FROM is required"),
  EMAIL_PASS: z.string().nonempty("EMAIL_PASS is required"),

  AWS_BUCKET_NAME: z.string().nonempty("AWS_BUCKET_NAME is required"),
  AWS_ACCESS_KEY: z.string().nonempty("AWS_ACCESS_KEY is required"),
  AWS_SECRET_KEY: z.string().nonempty("AWS_SECRET_KEY is required"),
  AWS_REGION: z.string().default("ap-south-1"),

  RP_KEY_ID: z.string().nonempty("RP_KEY_ID is required"),
  RP_KEY_SECRET: z.string().nonempty("RP_KEY_SECRET is required"),
  RP_WP_SECRET: z.string().nonempty("RP_WP_SECRET is required"),
});

export class EnvConfig {
  static envs: z.infer<typeof envSchema>;

  static {
    if (process.env.NODE_ENV !== "prod" && process.env.NODE_ENV !== "stag") {
      process.loadEnvFile(".env");
    }

    const parseResult = envSchema.safeParse(process.env);

    if (!parseResult.success) {
      console.error(
        "Invalid environment variable fields:",
        parseResult.error.issues.map((issue) => issue.path.join(".")),
      );
      throw new Error("Invalid environment variables. Please check the logs for details.");
    }

    EnvConfig.envs = parseResult.data;
  }
}
