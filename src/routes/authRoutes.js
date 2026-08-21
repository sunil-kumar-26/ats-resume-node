import express from "express";
import asyncHandler from "../middleware/asyncHandler.js";
import { signup,verifyOtp,resendOtp ,login} from "../controllers/auth.controller.js";
const router = express.Router();

router.post("/signup", asyncHandler(signup));
router.post("/login", asyncHandler(login));
router.post("/verify-otp", asyncHandler(verifyOtp));
router.post("/resend-otp", asyncHandler(resendOtp));

export default router;
