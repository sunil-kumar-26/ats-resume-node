import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const caPath = path.resolve(process.env.DB_SSL_CA);

async function testDatabase() {
  console.log("===== DIRECT MYSQL + SSL TEST =====");

  console.log("HOST:", process.env.DB_HOST);
  console.log("PORT:", process.env.DB_PORT);
  console.log("USER:", process.env.DB_USER);
  console.log("DATABASE:", process.env.DB_NAME);
  console.log("CA PATH:", caPath);
  console.log("CA EXISTS:", fs.existsSync(caPath));

  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,

      ssl: {
        ca: fs.readFileSync(caPath),
        rejectUnauthorized: true,
      },

      connectTimeout: 15000,
    });

    console.log("✅ MYSQL LOGIN SUCCESSFUL");

    const [rows] = await connection.query(
      "SELECT 1 AS connection_test",
    );

    console.log("✅ QUERY SUCCESSFUL:", rows);
  } catch (error) {
    console.error("❌ MYSQL TEST FAILED");
    console.error("NAME:", error.name);
    console.error("MESSAGE:", error.message);
    console.error("CODE:", error.code);
    console.error(error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("Connection closed");
    }
  }
}

testDatabase();