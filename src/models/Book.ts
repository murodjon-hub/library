import mongoose, { Schema, Document } from "mongoose";
import { BookStatus } from "../types/enum";

export interface IBook extends Document {
  title: string;
  author: string;
  year: number;
  status: BookStatus;
}

const bookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number, required: true },
  status: { type: String, enum: Object.values(BookStatus), default: BookStatus.AVAILABLE },
});

export default mongoose.model<IBook>("Book", bookSchema);
