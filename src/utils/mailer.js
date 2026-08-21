import { Resend } from "resend";
import path from "path";
import ejs from "ejs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmailOtp = async (otp, email) => {
  const html = await ejs.renderFile(
    path.join(__dirname, "../views/mail/verifyOtp.ejs"),
    { otp: otp },
  );

  return await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "verification OTP",
    html: html,
  });
};

export { sendEmailOtp };
