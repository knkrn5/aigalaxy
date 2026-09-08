import { UploadService } from "../services/uploadSerivce.js";
import { UploadValidator } from "../validators/uploadValidator.js";

export class UploadController {
  private constructor() {}

  public static async getPresignedUrl(req: any, res: any, next: any) {
    try {
      const { objectKey, download } = UploadValidator.getPresignUrlSchema.parse(req.query);
      const result = await UploadService.createGetPresignedUrl(objectKey, download);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  public static async putPresignedUrl(req: any, res: any, next: any) {
    try {
      const { objectKey, contentType } = UploadValidator.putPresignUrlSchema.parse(req.query);
      const result = await UploadService.createPutPresignedUrl(objectKey, contentType);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
