// import { PutObjectCommand } from "@aws-sdk/client-s3";
import { GetObjectCommand, PutObjectCommand, DeleteObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { awsClient } from "../clients/S3clients.js";
import { EnvConfig } from "../configs/envConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { AppError } from "../dtos/appError.js";

const bucketName = EnvConfig.envs.AWS_BUCKET_NAME;
const bucketPrefix = "";

interface downloadOptions {
  download?: boolean;
  filename?: string;
}

const getBucketKey = (objectKey: string) =>
  bucketPrefix ? `${bucketPrefix}/${objectKey.replace(/^\/+/, "")}` : objectKey.replace(/^\/+/, "");

export class UploadService {
  private constructor() {}

  public static async createGetPresignedUrl(objectKey: string, download: boolean) {
    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: objectKey,
      ResponseContentDisposition: `${download ? "attachment" : "inline"}; filename="${objectKey}"`,
    });

    const getUrl = await getSignedUrl(awsClient, command, {
      expiresIn: 15 * 60,
    });

    return new ApiResponse(200, true, "GET Presigned URL generated successfully", getUrl);
  }

  public static async createPutPresignedUrl(objectKey: string, contentType: string, contentLength: number) {
    if (contentLength > 1 * 1024 * 1024) {
      throw new AppError({ statusCode: 413, message: "File size exceeds the maximum limit of 1MB" });
    }

    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: getBucketKey(objectKey),
      ContentType: contentType,
      ContentLength: contentLength,
    });

    const putUrl = await getSignedUrl(awsClient, command, {
      expiresIn: 15 * 60,
      signableHeaders: new Set(["content-type", "content-length"]),
    });

    return new ApiResponse(200, true, "PUT Presigned URL generated successfully", putUrl);
  }

  /*  public static async createDeletePresignedUrl(objectKey: string) {
    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: getBucketKey(objectKey),
    });

    // console.log(command)
    return getSignedUrl(awsClient, command, {
      expiresIn: 15 * 60,
    });
  } */

  public static async deleteObject(objectKey: string) {
    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: getBucketKey(objectKey),
    });

    await awsClient.send(command);

    return new ApiResponse(200, true, "Object deleted successfully", null);
  }

  public static async getFileMetaData(objectKey: string) {
    try {
      const command = new HeadObjectCommand({
        Bucket: bucketName,
        Key: getBucketKey(objectKey),
      });
      const res = await awsClient.send(command);
      return { success: true, data: res };
    } catch (err) {
      console.log("Head object err", err);
      return { success: false, error: err };
    }
  }
}
