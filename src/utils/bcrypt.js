import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

async function bcryptPassword(password) {
  return await bcrypt.hash(password, 12);
}

async function bcryptOTP(OTP) {
  return await bcrypt.hash(OTP, 12);
}

async function comparePassword(password, storedPassword) {
  return await bcrypt.compare(password, storedPassword);
}

async function compareOTP(OTP, storedOTP) {
  return await bcrypt.compare(OTP, storedOTP);
}

export { bcryptPassword, comparePassword, bcryptOTP, compareOTP };
