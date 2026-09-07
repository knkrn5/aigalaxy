// // import { PutObjectCommand } from "@aws-sdk/client-s3";
// import { GetObjectCommand, PutObjectCommand, DeleteObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
// import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
// import { awsClient } from "../clients/S3clients.js";
// import { ApiResponse } from "../dtos/apiResponse.js";

// const bucketName = "aidebate";
// const bucketPrefix = "";

// interface downloadOptions {
//   download?: boolean;
//   filename?: string;
// }

// const createBucketKey = (objectKey: string) =>
//   bucketPrefix ? `${bucketPrefix}/${objectKey.replace(/^\/+/, "")}` : objectKey.replace(/^\/+/, "");

// export class UploadService {
//   private constructor() {}

//   public static async createGetPresignedUrl(objectKey: string, download: boolean) {
//     const command = new GetObjectCommand({
//       Bucket: bucketName,
//       Key: createBucketKey(objectKey),
//       ResponseContentDisposition: `${download ? "attachment" : "inline"}; filename="${objectKey}"`,
//     });

//     const url = await getSignedUrl(awsClient, command, {
//       expiresIn: 15 * 60,
//     });

//     return new ApiResponse(200, true, "GET Presigned URL generated successfully", url);
//   }

//   public static async createPutPresignedUrl(objectKey: string, contentType: string) {
//     const command = new PutObjectCommand({
//       Bucket: bucketName,
//       Key: createBucketKey(objectKey),
//       ContentType: contentType,
//     });

//     const url = await getSignedUrl(awsClient, command, {
//       expiresIn: 15 * 60,
//       signableHeaders: new Set(["content-type"]),
//     });

//     return new ApiResponse(200, true, "PUT Presigned URL generated successfully", url);
//   }

//   /*  public static async createDeletePresignedUrl(objectKey: string) {
//     const command = new DeleteObjectCommand({
//       Bucket: bucketName,
//       Key: createBucketKey(objectKey),
//     });

//     return getSignedUrl(awsClient, command, {
//       expiresIn: 15 * 60,
//     });
//   } */

//   public static async deleteObject(objectKey: string) {
//     const command = new DeleteObjectCommand({
//       Bucket: bucketName,
//       Key: createBucketKey(objectKey),
//     });

//     return awsClient.send(command);
//   }

//   public static async getFileMetaData(objectKey: string) {
//     try {
//       const command = new HeadObjectCommand({
//         Bucket: bucketName,
//         Key: createBucketKey(objectKey),
//       });
//       const res = await awsClient.send(command);
//       return { success: true, data: res };
//     } catch (err) {
//       console.log("Head object err", err);
//       return { success: false, error: err };
//     }
//   }
// }
