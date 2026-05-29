import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";

const route = Router();

route.get("/all-users", AdminController.getAllLoginedInUsers);
route.delete("/remove-session", AdminController.removeUserSession);

export { route as adminRouter };
