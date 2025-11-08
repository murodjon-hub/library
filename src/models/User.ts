import mongoose, { Schema, Document } from "mongoose";
import { UserRole } from "../types/enum";

export interface IUser extends Document {
  username: string;
  password: string;
  role: UserRole;
}

const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: Object.values(UserRole), default: UserRole.ADMIN },
});

export default mongoose.model<IUser>("User", userSchema);
