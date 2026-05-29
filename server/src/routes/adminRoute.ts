import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";

const route = Router();

route.get("/all-auth-users", AdminController.getAllLoginedInUsers);

export { route as adminRouter };
