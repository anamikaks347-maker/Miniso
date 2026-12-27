import mongoose, { Model } from "mongoose";

export interface IUser {
    name: string;
    email: string;
    password: string;
}

const userSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, { timestamps: true });

const userModel: Model<IUser> =
    (mongoose.models.users as Model<IUser>) ||
    mongoose.model<IUser>("users", userSchema);

export default userModel;