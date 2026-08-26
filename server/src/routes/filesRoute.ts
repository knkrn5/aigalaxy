import { Router } from "express";
import { storage } from "../middlewares/multer.js";
import { FilesController } from "../controllers/filesController.js";

const router = Router();

// router.post('/rt{/*path}', AIController.rt);
router.post("/tu", FilesController.tu);
router.post(
  "/upload",
  (req, res, next) => {
    if (Number.parseInt(req.headers["content-length"] || "0") > 1 * 1024 * 1024 + 5000) {
      res.setHeader("connection", "close");
      return res.status(413).json("file too large");
    }
    next();
  },
  // async (req, res, next) => {
  //   let cc = 0;
  //   const chunks: Buffer[] = [];
  //   await new Promise<void>((resolve, reject) => {
  //     req.on("data", (c) => {
  //       chunks.push(c);
  //       cc += c.length;
  //       if (cc > 1 * 1024 * 1024 + 5000) {
  //         // req.destroy();
  //         res.setHeader("connection", "close");
  //         return res.status(413).json("too large");
  //         // next();
  //       }
  //       // console.log("chunk", c.length);
  //     });
  //     req.on("error", reject);
  //     req.on("end", () => {
  //       console.log(`Received ${cc}`);
  //       resolve();
  //     });
  //   });

  //   console.log("file size", req.headers["content-length"], cc);

  //   // // if (Number.parseInt(req.headers["content-length"] || "0") > 1 * 1024 * 1024 + 5000)
  //   // if (cc > 1 * 1024 * 1024 + 5000) {
  //   //   // req.destroy();
  //   //   res.setHeader("connection", "close");
  //   //   return res.status(413).json("too large");
  //   //   // next();
  //   // }
  //   next();
  // },
  storage.array("file"),
  FilesController.upload,
);
router.get("/:fileName", FilesController.getFiles);

router.get("/down", (req, res) => {
  res.download("./public/test.png", (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(500).json({ error: "Failed to download file" });
    }
  });
});

router.delete("/:fileName", FilesController.remFiles);

export { router as filesRouter };
