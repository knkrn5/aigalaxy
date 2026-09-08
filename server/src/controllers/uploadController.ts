import type { Request, Response, NextFunction } from "express";
import { UploadService } from "../services/uploadSerivce.js";
import { UploadValidator } from "../validators/uploadValidator.js";

export class UploadController {
  private constructor() {}

  public static async getPresignedUrl(req: Request, res: Response, next: NextFunction) {
    try {
      const { objectKey, download } = UploadValidator.getPresignUrlSchema.parse(req.query);
      const result = await UploadService.createGetPresignedUrl(objectKey, download);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  public static async putPresignedUrl(req: Request, res: Response, next: NextFunction) {
    try {
      const { objectKey, contentType } = UploadValidator.putPresignUrlSchema.parse(req.query);
      const result = await UploadService.createPutPresignedUrl(objectKey, contentType);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  public static async deleteObject(req: Request, res: Response, next: NextFunction) {
    try {
      const { objectKey } = UploadValidator.deleteObjectSchema.parse(req.params);
      const result = await UploadService.deleteObject(objectKey);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
