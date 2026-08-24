import type { Request, Response, NextFunction } from "express";
import { FilesService } from '../services/filesService.js';

export class FilesController {
  private constructor() {}

  static async tu(req: Request, res: Response, next: NextFunction) {
    const files = req.files as Express.Multer.File[];
    console.log("files 1", req.body)
    try {
      const result = FilesService.tu(files);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      console.log('error msg', (err as Error).message);
      next(err);
    }
  }


  static async upload(req: Request, res: Response, next: NextFunction) {
    const files = req.files as Express.Multer.File[];
    try {
      const result = FilesService.upload(files);
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      console.log('error msg', (err as Error).message);
      next(err);
    }
  }

  static async getFiles(req: Request, res: Response, next: NextFunction) {
    try {
      const fileName = req.params.fileName as string;
      console.log('Controller getFiles received:', fileName);

      //===================================
      // req.on('aborted', () => {
      //   console.log('request abort by client');
      //   return res.end('Request aborted by client');
      // });

      // res.on('close', () => {
      //   console.log('response closed');
      // });

      // res.on('finish', () => {
      //   console.log('response finished');
      // });

      // res.on('error', (err) => {
      //   console.log('response error', err);
      // });

      //================================
      const result = await FilesService.getFiles(fileName);

      if (result.success) {
        return res.sendFile(result.data, (err) => {
          if (err) {
            console.error('Error sending file:', err);
            next(err);
          }
        });
      }

      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      console.log('error msg', (err as Error).message);
      next(err);
    }
  }
}
