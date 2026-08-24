import { ApiResponse } from "../dtos/apiResponse.js";
import { FilesManager } from "../managers/filesManager.js";
import { FilepathManager } from "../utils/filepathManager.js";

export class FilesService {
  private constructor() {}

  static tu(files: Express.Multer.File[]): ApiResponse {
    if (!files || files.length === 0) {
      return new ApiResponse(404, false, "No files uploaded", null);
    }
    // console.log('Service Upload Files received:', files);

    const fileNames = files.map((file) => {
      return { originalName: file.originalname, fileName: file.filename };
    });
    // console.log('Uploaded files:', fileNames);

    return new ApiResponse(200, true, "Files uploaded successfully", fileNames);
  }

  static upload(files: Express.Multer.File[]): ApiResponse {
    if (!files || files.length === 0) {
      return new ApiResponse(404, false, "No files uploaded", null);
    }
    // console.log('Service Upload Files received:', files);

    const fileNames = files.map((file) => {
      return { originalName: file.originalname, fileName: file.filename };
    });
    // console.log('Uploaded files:', fileNames);

    return new ApiResponse(200, true, "Files uploaded successfully", fileNames);
  }

  static async getFiles(fileName: string): Promise<ApiResponse> {
    console.log(fileName);

    const filePath = FilepathManager.createSourceCodeApath("public", fileName);
    const doesFileExist = await FilesManager.doesFileExists(filePath);

    if (!doesFileExist) {
      return new ApiResponse(404, false, "File not found", null);
    }

    return new ApiResponse(200, true, "File retrieved successfully", filePath);
  }
}
