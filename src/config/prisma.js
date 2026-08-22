import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
dotenv.config();

const caPath = path.resolve(process.env.DB_SSL_CA);

console.log("===== DATABASE CONFIG =====");
console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_PORT:", process.env.DB_PORT);
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_NAME:", process.env.DB_NAME);
console.log("SSL CA Path:", caPath);
console.log("SSL CA Exists:", fs.existsSync(caPath));
console.log("===========================");

const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  connectionLimit: 5,

   connectTimeout: 15000,

  ssl: {
    ca: fs.readFileSync(caPath),
    rejectUnauthorized: true,
  },
});

const prisma = new PrismaClient({
  adapter,
});

// 👇 YE CODE YAHAN ADD KARO
async function testDatabaseConnection() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("✅ PRISMA DATABASE CONNECTED");
  } catch (error) {
    console.error("❌ PRISMA DATABASE FAILED:", error);
  }
}

testDatabaseConnection();

export default prisma;
