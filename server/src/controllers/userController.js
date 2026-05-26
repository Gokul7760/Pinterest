import Post from "../models/Post.js";
import User from "../models/User.js";

export async function getProfile(req, res, next) {
  try {
    const user = await User.findOne({ username: req.params.username })
      .populate({
        path: "savedPosts",
        populate: { path: "owner", select: "name username avatar" },
        options: { sort: { createdAt: -1 } }
      });

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    const posts = await Post.find({ owner: user._id })
      .populate("owner", "name username avatar")
      .sort({ createdAt: -1 });

    res.json({ user, posts, savedPosts: user.savedPosts });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const user = await User.findById(req.user._id);
    user.name = req.body.name ?? user.name;
    user.bio = req.body.bio ?? user.bio;
    user.avatar = req.body.avatar ?? user.avatar;
    await user.save();

    res.json({
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
      avatar: user.avatar
    });
  } catch (error) {
    next(error);
  }
}
