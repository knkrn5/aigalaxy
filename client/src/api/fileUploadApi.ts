import { globalAxios } from "./axiosInterceptor";
import type { SimpleApiResult } from "../types";
import { errorHandler } from "../utils/errorHandler";
import type { AxiosProgressEvent } from "axios";

export async function uploadFile(
  formData: FormData,
  cb: (progressEvent: AxiosProgressEvent) => void,
): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/files/upload", formData, {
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
    const res = await globalAxios.delete(`/files/${fileName}`);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to delete file");
  }
}