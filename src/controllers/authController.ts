import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/User";
import { UserRole } from "../types/enum";

export const getSignup = (req: Request, res: Response) => res.render("auth/signup");

export const postSignup = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ username, password: hashed, role: UserRole.ADMIN });
  res.redirect("/login");
};

export const getLogin = (req: Request, res: Response) => res.render("auth/login");

export const postLogin = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.send("User not found");
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send("Invalid password");
  req.session.user = user;
  res.redirect("/");
};

export const logout = (req: Request, res: Response) => {
  req.session.destroy(() => res.redirect("/login"));
};
