import { UploadService } from "../services/uploadSerivce.js";

export class UploadController {
  private constructor() {}

  public static async getPresignedUrl(req: any, res: any, next: any) {
    try {
      const { objectKey, download } = req.query;
      const url = await UploadService.createGetPresignedUrl(objectKey, download === "true");
      res.status(200).json({ url });
    } catch (err) {
      next(err);
    }
  }

  public static async putPresignedUrl(req: any, res: any, next: any) {
    try {
      const { objectKey, contentType } = req.query;
      const url = await UploadService.createPutPresignedUrl(objectKey, contentType);
      res.status(200).json({ url });
    } catch (err) {
      next(err);
    }
  }
}
