// import { Router } from "express";
// import { storage } from "../middlewares/multer.js";
// import { FilesController } from "../controllers/filesController.js";
//
// const router = Router();
//
// router.post("/tu", FilesController.tu);
// router.post(
//   "/upload",
//   (req, res, next) => {
//     if (Number.parseInt(req.headers["content-length"] || "0") > 1 * 1024 * 1024) {
//       res.setHeader("connection", "close");
//       return res.status(413).json("file too large");
//     }
//     next();
//   },
//   storage.array("file"),
//   FilesController.upload,
// );
// router.get("/:fileName", FilesController.getFiles);
//
// router.get("/down", (req, res) => {
//   res.download("./public/test.png", (err) => {
//     if (err) {
//       console.error("Error sending file:", err);
//       res.status(500).json({ error: "Failed to download file" });
//     }
//   });
// });
//
// router.delete("/:fileName", FilesController.remFiles);
//
// export { router as filesRouter };
