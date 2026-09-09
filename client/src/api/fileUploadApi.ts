import { globalAxios } from "./axiosInterceptor";
import axios from "axios";
import type { SimpleApiResult } from "../types";
import { errorHandler } from "../utils/errorHandler";
import type { AxiosProgressEvent } from "axios";

export async function getGetSignUrl(fileName: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.get("/upload/get-presigned-url", {
      params: {
        objectKey: fileName,
      },
    });
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to get signed URL");
  }
}

export async function getPutSignUrl(fileName: string, contentType: string, contentLength: number): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.get("/upload/put-presigned-url", {
      params: {
        objectKey: fileName,
        contentType,
        contentLength: contentLength,
      },
    });

    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to get signed URL");
  }
}

export async function uploadFile(
  file: File,
  fileName: string,
  cb: (progressEvent: AxiosProgressEvent) => void,
): Promise<SimpleApiResult> {
  try {
    const putUrlRes = await getPutSignUrl(fileName, file.type, file.size);
    if (!putUrlRes.success) {
      return { success: false, message: putUrlRes.message };
    }

    const res = await axios.put(putUrlRes.message, file, {
      headers: { "Content-Type": file.type },
      onUploadProgress: (progressEvent) => {
        cb(progressEvent);
      },
    });

    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to upload file");
  }
}

export async function deleteFile(fileName: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.delete(`/upload/${fileName}`);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to delete file");
  }
}
