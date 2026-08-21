import { Router } from "express";
import contactUs from "../controllers/landing.controller.js";

const router = Router();

router.post("/contact-info",contactUs);

export default router;
