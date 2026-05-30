import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";
import { validateRoleAccessMiddleware } from "../middlewares/authMiddlewares.js";

const route = Router();

route.get("/all-users", validateRoleAccessMiddleware(["admin", "manager"]), AdminController.getAllLoginedInUsers);
route.delete("/remove-session", validateRoleAccessMiddleware(["admin", "manager"]), AdminController.removeUserSession);
route.delete("/delete-user/:userId", validateRoleAccessMiddleware(["admin"]), AdminController.deleteUser);

export { route as adminRouter };
