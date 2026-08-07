import { Router } from "express";
import { AccountController } from "../controllers/accountController.js";
import { storage } from "../middlewares/multer.js";
import { verifyCsrfMiddleware } from "../middlewares/csrfMiddleware.js";

const router = Router();

router.post("/profile", verifyCsrfMiddleware, (req, res, next) => {
  const postData = req.body;
  console.log("body data", postData);

  try {
    return res.status(200).json("Profile updated successfully");
  } catch (err) {
    next(err);
  }
});
router.get("/profile", AccountController.getUserProfile);
router.put("/update", storage.none(), AccountController.update);
router.delete("/delete", AccountController.deleteUser);

export { router as accountRouter };
