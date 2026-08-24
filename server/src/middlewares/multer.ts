import multer from "multer";
import path from "node:path";

const storage = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "public");
    },
    filename: function (req, file, cb) {
      const id = crypto.randomUUID();
      const ext = path.extname(file.originalname);
      cb(null, `${id}${ext}`);
      // req.on("data", (chunk) => {
      //     // console.log(chunk.toString());
      //     console.log("data receiving");
      // })
    },
  }),

  limits: {
    fileSize: 1 * 1024 * 1024, // 1 MB
  },
});

export { storage };
