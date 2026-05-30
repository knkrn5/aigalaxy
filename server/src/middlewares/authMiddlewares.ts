import type { Request, Response, NextFunction } from "express";

const roleGroups = {
  grp1: ["admin"],
  grp2: ["admin", "manager"],
  grp3: ["admin", "manager", "user"],
};

export const validateRoleAccessMiddleware = (roleGrp: keyof typeof roleGroups = "grp1") => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = req.sessionData?.role;

      const allowedRoles = roleGroups[roleGrp];
      if (!userRole || !allowedRoles.includes(userRole)) {
        return res.status(403).json("Forbidden: Role not authorized");
      }

      next();
    } catch (err) {
      next(err);
    }
  };
};
