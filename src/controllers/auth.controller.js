import prisma from "../config/prisma.js";
import { bcryptOTP, bcryptPassword, comparePassword } from "../utils/bcrypt.js";
import { signJwt } from "../utils/jwt.js";
import { sendEmailOtp } from "../utils/mailer.js";
import generateOTP from "../utils/otpGenerator.js";

export const signup = async (req, res) => {
  try {
    const { email, password, confirmPassword, name, pin, terms, phone } =
      req.body;
    // console.log("data here😒😒", req.body);

    // Check if the email already exists in the database
    const emailExists = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (emailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const otp = generateOTP();
    const hashedPassword = await bcryptPassword(password);
    const hashedOTP = await bcryptOTP(String(otp));

    const result = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        otp: hashedOTP,
        pin,
        phone,
      },
    });

    if (!result) {
      return res.status(400).json({ message: "Signup failed" });
    }

    await sendEmailOtp(otp, email);

    res.status(200).json({
      success: true,
      message: "Please check your email for the verification OTP.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if the email already exists in the database
    const userExist = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!userExist) {
      return res.status(400).json({ message: "Email not exists" });
    }

    const password_true = await comparePassword(password, userExist.password);

    if (!password_true) {
      return res
        .status(400)
        .json({ success: false, message: "password is invalid" });
    }

    if (!userExist.isEmailVerified) {
      return res
        .status(403)
        .json({ message: "Please verify your email before logging in" });
    }

    const payLoad = {
      id: userExist.id,
      email: userExist.email,
    };

    const token = signJwt(payLoad);

    res.status(200).json({
      success: true,
      message: "login successfull",
      token: token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// verifyOtp
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: "User not found" });

    if (!user.otp) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const isValid = await comparePassword(String(otp), user.otp);
    if (!isValid)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    await prisma.user.update({
      where: { email },
      data: { otp: null, isEmailVerified: true },
    });

    const payload = { id: user.id, email: user.email };
    const token = signJwt(payload);

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
      token: token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// resendOtp
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: "User not found" });

    const otp = generateOTP();
    const hashedOTP = await bcryptOTP(String(otp));
    await prisma.user.update({ where: { email }, data: { otp: hashedOTP } });
    await sendEmailOtp(otp, email);

    res
      .status(200)
      .json({ success: true, message: "OTP resent to your email" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
