import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import multer from "multer";
import errorMiddleware from "./src/middleware/errorMiddleware.js";
import prisma from "./src/config/prisma.js";
import AppError from "./src/utils/AppError.js";
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://10.189.216.157:5173"],
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(express.json());

app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorMiddleware);

export default app;
