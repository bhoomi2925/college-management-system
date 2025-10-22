import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "'fallbacksecret'";

export const signUser = (user) => {
  return jwt.sign({ email: user.email }, JWT_SECRET, {
    subject: user._id.toString(),
    expiresIn: "7d",
  });
};

export const verifyToken = (token) => jwt.verify(token, JWT_SECRET);
