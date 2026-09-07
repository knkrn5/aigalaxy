import { S3Client } from "@aws-sdk/client-s3";
import { EnvConfig } from "../configs/envConfigs.js";

export const awsClient = new S3Client({
  // endpoint,
  region: EnvConfig.envs.AWS_REGION,
  requestChecksumCalculation: "WHEN_REQUIRED",
  credentials: {
    accessKeyId: EnvConfig.envs.AWS_ACCESS_KEY,
    secretAccessKey: EnvConfig.envs.AWS_SECRET_KEY,
  },
});
