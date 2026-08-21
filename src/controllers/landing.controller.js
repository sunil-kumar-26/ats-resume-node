import prisma from "../config/prisma.js";

async function contactUs(req, res) {
  try {
    const { fullName, email, topic, message } = req.body;

    const contactInfo = await prisma.contactInfo.create({
      data: {
        fullName,
        email,
        topic,
        message,
      },
    });
    res.status(201).json({
      message: "Contact information submitted successfully",
      contactInfo,
    });
  } catch (err) {
    console.error("Error submitting contact form:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

export default contactUs;
