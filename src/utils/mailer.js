import { Resend } from "resend";
import path from "path";
import ejs from "ejs";
import dotenv from "dotenv";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

const sendResetMail = async ({ to, resetUrl }) => {
  return await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to,
    subject: "Test mail",
    html: `
      <p>You requested a password reset.</p>
      <p><a href="${resetUrl}">Reset Password</a></p>
      <p>If you didn't request this, ignore this email.</p>
    `,
  });
};
await sendResetMail({
  to: "sunilworld1234ss@gmail.com",
  resetUrl: "https://example.com/reset"
});