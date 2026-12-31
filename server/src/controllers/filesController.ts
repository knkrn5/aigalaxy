// import type { Request, Response, NextFunction } from "express";
// import { FilesService } from "../services/filesService.js";
//
// export class FilesController {
//   private constructor() {}
//
//   static async tu(req: Request, res: Response, next: NextFunction) {
//     const files = req.files as Express.Multer.File[];
//
//     let cc = 0;
//     const chunks: Buffer[] = [];
//     await new Promise<void>((resolve, reject) => {
//       req.on("data", (c) => {
//         chunks.push(c);
//         cc += c.length;
//         console.log("chunk", c.length);
//       });
//       req.on("error", reject);
//       req.on("end", () => {
//         console.log(`Received ${cc}`);
//         resolve();
//       });
//     });
//     const raw = Buffer.concat(chunks);
//     console.log(raw.slice(0, 500).toString("utf-8"));
//
//     try {
//       const result = FilesService.tu(files);
//       return res.status(result.statusCode).json(result.data);
//     } catch (err) {
//       console.log("error msg", (err as Error).message);
//       next(err);
//     }
//   }
//
//   static async upload(req: Request, res: Response, next: NextFunction) {
//     const files = req.files as Express.Multer.File[];
//     try {
//       const result = FilesService.upload(files);
//       return res.status(result.statusCode).json(result.success ? result.data : result.message);
//     } catch (err) {
//       console.log("error msg", (err as Error).message);
//       next(err);
//     }
//   }
//
//   static async getFiles(req: Request, res: Response, next: NextFunction) {
//     try {
//       const fileName = req.params.fileName as string;
//       console.log("Controller getFiles received:", fileName);
//
//       const result = await FilesService.getFiles(fileName);
//
//       if (result.success) {
//         return res.sendFile(result.data, (err) => {
//           if (err) {
//             console.error("Error sending file:", err);
//             next(err);
//           }
//         });
//       }
//
//       return res.status(result.statusCode).json(result.data);
//     } catch (err) {
//       console.log("error msg", (err as Error).message);
//       next(err);
//     }
//   }
//
//   static async remFiles(req: Request, res: Response, next: NextFunction) {
//     try {
//       const fileName = req.params.fileName as string;
//       console.log("Controller remFiles received:", fileName);
//
//       const result = await FilesService.remFiles(fileName);
//
//       return res.status(result.statusCode).json(result.message);
//     } catch (err) {
//       console.log("error msg", (err as Error).message);
//       next(err);
//     }
//   }
// }
