import type { Request, Response, NextFunction } from "express";

export const validateRoleAccessMiddleware = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = req.sessionData?.role;

      if (!userRole || !allowedRoles.includes(userRole)) {
        return res.status(403).json("Forbidden: Role not authorized");
      }

      next();
    } catch (err) {
      next(err);
    }
  };
};

// export const validateRoleAction = (currentRole, targetRole) => {
//   return (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const userRole = req.sessionData?.role;

//       // if (!userRole || !allowedRoles.includes(userRole)) {
//       //   return res.status(403).json("Forbidden: Role not authorized");
//       // }

//       next();
//     } catch (err) {
//       next(err);
//     }
//   };
// };
