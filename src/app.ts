import express from "express";
import session from "express-session";
import dotenv from "dotenv";
import path from "path";
import { connectDB } from "./config/db";
import authRoutes from "./routes/authRoutes";
import bookRoutes from "./routes/bookRoutes";
import { isAuthenticated } from "./middleware/authMiddleware";

dotenv.config();
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(session({
  secret: process.env.SESSION_SECRET || "secret",
  resave: false,
  saveUninitialized: false
}));

connectDB(process.env.MONGO_URI || "");

app.use("/", authRoutes);
app.use("/", isAuthenticated, bookRoutes);

export default app;
