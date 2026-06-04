import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";
import { validateRoleAccessMiddleware } from "../middlewares/authMiddlewares.js";
import { validateSessionMiddleware } from "../middlewares/sessionMiddleware/validateSession.js";

const route = Router();

route.get("/all-users", validateRoleAccessMiddleware("grp3"), AdminController.getAllLoginedInUsers);
route.delete("/remove-session", validateRoleAccessMiddleware("grp3"), AdminController.removeUserSession);
route.delete("/delete-user/:userId", validateRoleAccessMiddleware("grp2"), AdminController.deleteUser);

export { route as adminRouter };
