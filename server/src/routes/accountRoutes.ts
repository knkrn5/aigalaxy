import { Router } from "express";
import { AccountController } from "../controllers/accountController.js";
import { storage } from "../middlewares/multer.js";

const router = Router();

router.get("/profile", AccountController.getAccountDetails);
router.put("/update", storage.none(), AccountController.update);


export { router as accountRouter };
