import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import multer from "multer";
import errorMiddleware from "./src/middleware/errorMiddleware.js";
import prisma from "./src/config/prisma.js";
import AppError from "./src/utils/AppError.js";
import authRouter from "./src/routes/authRoutes.js";
import userRouter from "./src/routes/userRoute.js";
import { sendEmailOtp } from "./src/utils/mailer.js";
import uploadRouter from "./src/routes/uploadRoutes.js";
import historyRoutes from "./src/routes/historyRoutes.js";
import landingRoutes from "./src/routes/landingRoutes.js";
const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://10.189.216.157:5173",
      "https://ats-resume-analyser.netlify.app/",
    ],
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(express.json());
app.set("view engine", "ejs");
app.use(express.static("./public"));

app.use("/api", authRouter);
app.use("/api", userRouter);
app.use("/api", uploadRouter);
app.use("/api", historyRoutes);
app.use("/api", landingRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ATS Resume Backend is running..",
  });
});

app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorMiddleware);

export default app;
