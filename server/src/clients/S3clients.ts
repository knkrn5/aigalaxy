import { S3Client } from "@aws-sdk/client-s3";
import { EnvConfig } from "../configs/envConfigs.js";

export const awsClient = new S3Client({
  // endpoint,
  region: EnvConfig.envs.AWS_REGION,
  requestChecksumCalculation: "WHEN_REQUIRED",
  credentials: {
    accessKeyId: EnvConfig.envs.S3_ACCESS_KEY,
    secretAccessKey: EnvConfig.envs.S3_SECRET_KEY,
  },
});
