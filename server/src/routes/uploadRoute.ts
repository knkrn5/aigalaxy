import { Router } from "express";
import { UploadController } from "../controllers/uploadController.js";

const route = Router();


route.get("/get-presigned-url", UploadController.createGetPresignedUrl);
route.get("/put-presigned-url", UploadController.createPutPresignedUrl);
route.delete("/:objectKey", UploadController.deleteObject);

export { route as uploadRoute };