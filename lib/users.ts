
import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";

const SALT_ROUNDS = 12;

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const User =
  mongoose.models.User || mongoose.model("User", userSchema);

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
}) {
  await connectDB();

  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  if (!name || !email || input.password.length < 8) {
    throw new Error("입력값을 확인해주세요.");
  }

  const existing = await User.findOne({ email });

  if (existing) {
    throw new Error("이미 가입된 이메일입니다.");
  }

  const passwordHash = await bcrypt.hash(
    input.password,
    SALT_ROUNDS
  );

  const user = await User.create({
    name,
    email,
    passwordHash,
  });

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
  };
}
