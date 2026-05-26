import Post from "../models/Post.js";
import User from "../models/User.js";

const CATEGORIES = ["Design", "Travel", "Food", "Fashion", "Architecture", "Art", "Nature", "Product"];

function buildImageUrl(req, file) {
  return `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;
}

export async function getPosts(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 12, 30);
    const skip = (page - 1) * limit;
    const { search, category } = req.query;
    const filter = {};

    if (category && category !== "All") filter.category = category;
    if (search) filter.$text = { $search: search };

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .populate("owner", "name username avatar")
        .sort(search ? { score: { $meta: "textScore" }, createdAt: -1 } : { createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Post.countDocuments(filter)
    ]);

    res.json({ posts, page, totalPages: Math.ceil(total / limit), categories: CATEGORIES });
  } catch (error) {
    next(error);
  }
}

export async function createPost(req, res, next) {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("Image is required");
    }

    const tags = req.body.tags
      ? req.body.tags.split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean)
      : [];

    const post = await Post.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      tags,
      imageUrl: buildImageUrl(req, req.file),
      owner: req.user._id
    });

    await post.populate("owner", "name username avatar");
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
}

export async function getPostById(req, res, next) {
  try {
    const post = await Post.findById(req.params.id)
      .populate("owner", "name username avatar bio")
      .populate("comments.user", "name username avatar");

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
}

export async function toggleLike(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    const liked = post.likes.some((id) => id.equals(req.user._id));
    post.likes = liked ? post.likes.filter((id) => !id.equals(req.user._id)) : [...post.likes, req.user._id];
    await post.save();

    res.json({ liked: !liked, likes: post.likes.length });
  } catch (error) {
    next(error);
  }
}

export async function toggleSave(req, res, next) {
  try {
    const user = await User.findById(req.user._id);
    const saved = user.savedPosts.some((id) => id.equals(req.params.id));
    user.savedPosts = saved
      ? user.savedPosts.filter((id) => !id.equals(req.params.id))
      : [...user.savedPosts, req.params.id];
    await user.save();

    res.json({ saved: !saved, savedPosts: user.savedPosts });
  } catch (error) {
    next(error);
  }
}

export async function addComment(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    post.comments.push({ body: req.body.body, user: req.user._id });
    await post.save();
    await post.populate("comments.user", "name username avatar");

    res.status(201).json(post.comments.at(-1));
  } catch (error) {
    next(error);
  }
}

export async function getCategories(_req, res) {
  res.json(CATEGORIES);
}
