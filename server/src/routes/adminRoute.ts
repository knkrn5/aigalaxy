import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";
import { validateRoleAccessMiddleware } from "../middlewares/authMiddlewares.js";

const route = Router();

route.get("/all-users", validateRoleAccessMiddleware("grp2"), AdminController.getAllLoginedInUsers);
route.delete("/remove-session", validateRoleAccessMiddleware("grp2"), AdminController.removeUserSession);
route.delete("/delete-user/:userId", validateRoleAccessMiddleware("grp1"), AdminController.deleteUser);

export { route as adminRouter };
