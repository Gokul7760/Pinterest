import User from "../models/User.js";
import { signToken } from "../utils/token.js";

function sendUser(res, user, status = 200) {
  res.status(status).json({
    token: signToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
      avatar: user.avatar
    }
  });
}

export async function register(req, res, next) {
  try {
    const { name, username, email } = req.body;

    if (!name || !username || !email) {
      res.status(400);
      throw new Error("All fields are required");
    }

    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      sendUser(res, exists);
      return;
    }

    const user = await User.create({ name, username, email });
    sendUser(res, user, 201);
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400);
      throw new Error("Email is required");
    }

    let user = await User.findOne({ email });

    if (!user) {
      const baseUsername = email.split("@")[0].toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18) || "zuntra";
      const username = `${baseUsername}${Math.floor(Math.random() * 9000) + 1000}`;
      user = await User.create({
        name: email.split("@")[0] || "Zuntra User",
        username,
        email
      });
    }

    sendUser(res, user);
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.json({ user: req.user });
}
