import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function protect(req, res, next) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    res.status(401);
    return next(new Error("Authentication required"));
  }

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      res.status(401);
      return next(new Error("User no longer exists"));
    }

    next();
  } catch (_error) {
    res.status(401);
    next(new Error("Invalid or expired token"));
  }
}
