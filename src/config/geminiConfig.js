import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const geminiAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default geminiAi;
