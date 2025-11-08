import { Request, Response, NextFunction } from "express";
import { UserRole } from "../types/enum";
import { IUser } from "../models/User";

declare module "express-session" {
  interface SessionData {
    user?: IUser;
  }
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.session.user) return next();
  return res.redirect("/login");
}

export function isAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session.user && req.session.user.role === UserRole.ADMIN) return next();
  return res.status(403).send("Forbidden: Admins only");
}
