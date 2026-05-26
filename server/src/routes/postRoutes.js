import express from "express";
import {
  addComment,
  createPost,
  getCategories,
  getPostById,
  getPosts,
  toggleLike,
  toggleSave
} from "../controllers/postController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/categories", getCategories);
router.post("/", protect, upload.single("image"), createPost);
router.get("/:id", getPostById);
router.post("/:id/like", protect, toggleLike);
router.post("/:id/save", protect, toggleSave);
router.post("/:id/comments", protect, addComment);

export default router;
