import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const signJwt = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

const verifyJwt = (token) => {
    console.log("flag 1")
  const res=jwt.verify(token, process.env.JWT_SECRET);
  console.log("flag 2",res)
  return res
};

export { signJwt, verifyJwt };
