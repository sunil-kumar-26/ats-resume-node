import express from "express";
import asyncHandler from "../middleware/asyncHandler.js";

import { authenticate } from "../middleware/auth.middleware.js";
import uploadFile from "../middleware/uploadMiddleware.js";
import uploadToCloudinary from "../middleware/uploadTocloudinary.js";
import uploadResume from "../controllers/upload.controller.js";

const router = express.Router();

router.post(
  "/upload",
    authenticate,
  uploadFile.single("resume"),
  uploadResume,
  
);

export default router;
