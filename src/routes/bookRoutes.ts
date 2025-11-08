import express from "express";
import { listBooks, getAddBook, postAddBook, getEditBook, postEditBook } from "../controllers/bookController";
import { isAdmin } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", listBooks);
router.get("/books/add", isAdmin, getAddBook);
router.post("/books/add", isAdmin, postAddBook);
router.get("/books/edit/:id", isAdmin, getEditBook);
router.post("/books/edit/:id", isAdmin, postEditBook);

export default router;
