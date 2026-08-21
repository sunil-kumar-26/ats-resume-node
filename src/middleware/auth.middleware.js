// middleware/auth.middleware.js
import { verifyJwt } from "../utils/jwt.js";
import prisma from "../config/prisma.js";

/**
 * Authenticates the request via a Bearer token.
 * On success, attaches the DB user to req.user (minus password/otp).
 */
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = verifyJwt(token);

      console.log("Decoded JWT:", decoded);
  
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return res
          .status(401)
          .json({ message: "Token expired, please log in again",error:err });
      }

      return res.status(401).json({ message: "Invalid token",reason:err });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        isEmailVerified: true,
        createdAt: true,
        // password and otp intentionally excluded
      },
    });

    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Authentication failed" });
  }
};

/**
 * Gate for routes that require a verified email.
 * Use after `authenticate`.
 */
export const requireVerifiedEmail = (req, res, next) => {
  if (!req.user?.isEmailVerified) {
    return res
      .status(403)
      .json({ message: "Please verify your email to continue" });
  }
  next();
};

/**
 * Optional auth — attaches req.user if a valid token is present,
 * but doesn't reject the request if it's missing/invalid.
 * Useful for routes that behave differently for logged-in users
 * without requiring login (e.g. public + personalized views).
 */
export const attachUserIfPresent = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next();
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyJwt(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, name: true, email: true, isEmailVerified: true },
    });

    if (user) req.user = user;
    next();
  } catch {
    // Invalid/expired token — just proceed unauthenticated
    next();
  }
};
