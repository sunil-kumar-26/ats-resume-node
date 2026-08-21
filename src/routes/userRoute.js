import express from "express";
import asyncHandler from "../middleware/asyncHandler.js";
import {profile,user} from "../controllers/user.controller.js";
import { getDashboardStats } from "../controllers/dashboard.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/user",authenticate ,asyncHandler(user));
router.post("/profile", authenticate, asyncHandler(profile));
router.get("/dashboard/stats", authenticate, asyncHandler(getDashboardStats));

export default router;
