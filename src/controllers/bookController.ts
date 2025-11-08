import { Request, Response } from "express";
import Book from "../models/Book";

export const listBooks = async (req: Request, res: Response) => {
  const books = await Book.find();
  res.render("books/list", { books });
};

export const getAddBook = (req: Request, res: Response) => res.render("books/add");

export const postAddBook = async (req: Request, res: Response) => {
  const { title, author, year, status } = req.body;
  await Book.create({ title, author, year, status });
  res.redirect("/");
};

export const getEditBook = async (req: Request, res: Response) => {
  const book = await Book.findById(req.params.id);
  res.render("books/edit", { book });
};

export const postEditBook = async (req: Request, res: Response) => {
  const { title, author, year, status } = req.body;
  await Book.findByIdAndUpdate(req.params.id, { title, author, year, status });
  res.redirect("/");
};
