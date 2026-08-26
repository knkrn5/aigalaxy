import multer from "multer";
import path from "node:path";
import crypto from "crypto";

const storage = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "public");
    },
    filename: async function (req, file, cb) {
      const id = crypto.randomUUID();
      const ext = path.extname(file.originalname);
      cb(null, `${id}${ext}`);

      let cc = 0;
      const chunks: Buffer[] = [];
        req.on("data", (c) => {
          chunks.push(c);
          cc += c.length;
          if (cc > 1 * 1024 * 1024 + 5000) {
            req.destroy();
            // throw new Error("File size exceeds the limit of 1MB");
          }
        });
    },
  }),

  limits: {
    fileSize: 1 * 1024 * 1024, // 1 MB
  },
});

export { storage };
