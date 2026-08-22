import dns from "dns";
import net from "net";
import dotenv from "dotenv";

dotenv.config();

console.log("===== NETWORK TEST START =====");

console.log("HOST:", process.env.DB_HOST);
console.log("PORT:", process.env.DB_PORT);

// DNS TEST
dns.lookup(process.env.DB_HOST, (err, address) => {
  if (err) {
    console.error("❌ DNS LOOKUP FAILED:", err.message);
  } else {
    console.log("✅ DNS RESOLVED:", address);
  }

  // PORT / SOCKET TEST
  const socket = net.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    timeout: 10000,
  });

  socket.on("connect", () => {
    console.log("✅ SOCKET CONNECTION SUCCESSFUL");
    console.log("Render can reach Aiven database!");
    socket.end();
  });

  socket.on("timeout", () => {
    console.error("❌ SOCKET CONNECTION TIMEOUT");
    socket.destroy();
  });

  socket.on("error", (error) => {
    console.error("❌ SOCKET CONNECTION FAILED:", error.message);
  });
});