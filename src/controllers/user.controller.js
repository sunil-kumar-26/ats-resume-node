import prisma from "../config/prisma.js";

export const profile = async (req, res) => {
  try {
    const { industry, role, experience } = req.body;
    const userId = req.user.id; // Assuming the user ID is attached to req.user by the authenticate middleware

    // Check if the user already has a profile
    const existingProfile = await prisma.profile.findFirst({
      where: {userId: userId },
    });

    if (existingProfile) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    const result = await prisma.profile.create({
      data: {
        industry,
        role,
        experience,
        userId,
      },
    });



    if (!result) {
      return res.status(400).json({ message: "Profile creation failed" });
    }

const profile = await prisma.profile.findUnique({
  where: {
    id: result.id,
  },
  select: {
    id: true,
    industry: true,
    role: true,
    experience: true,
    createdAt: true,

    user: {
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        dob: true,
        isEmailVerified: true,
      },
    },
  },
});

    res
      .status(201)
      .json({ message: "Profile created successfully", data: profile });
      
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};



export const user = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        dob: true,
        isEmailVerified: true,
        createdAt: true,
        profile: {
          select: {
            id: true,
            industry: true,
            role: true,
            experience: true,
            createdAt: true,
          },
        },
      },
    });

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    // Shape this the same way `profile` does, so the frontend
    // can store/consume both responses identically.
    const response = {
      id: result.profile?.id ?? null,
      industry: result.profile?.industry ?? null,
      role: result.profile?.role ?? null,
      experience: result.profile?.experience ?? null,
      createdAt: result.profile?.createdAt ?? result.createdAt,
      user: {
        id: result.id,
        name: result.name,
        email: result.email,
        phone: result.phone,
        dob: result.dob,
        isEmailVerified: result.isEmailVerified,
      },
    };

    res.status(200).json({ success: true, data: response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};