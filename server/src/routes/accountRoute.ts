import { Router } from "express";
import { AccountController } from "../controllers/accountController.js";
import { storage } from "../middlewares/multer.js";

const router = Router();

router.get("/profile", AccountController.getUserProfile);
router.put("/update", storage.none(), AccountController.update);
router.delete("/delete", AccountController.deleteUser);


export { router as accountRouter };
