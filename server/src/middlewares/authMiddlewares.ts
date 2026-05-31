import type { Request, Response, NextFunction } from "express";

export type RoleType = "user" | "manager" | "admin" | "owner";

export const roleRank = {
  user: 1,
  manager: 2,
  admin: 3,
  owner: 4,
};

export const roleGroups = {
  grp1: ["owner"],
  grp2: ["owner", "admin"],
  grp3: ["owner", "admin", "manager"],
  grp4: ["owner", "admin", "manager", "user"],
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
