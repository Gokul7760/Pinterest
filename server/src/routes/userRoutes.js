import express from "express";
import { getProfile, updateProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:username", getProfile);
router.put("/me/profile", protect, updateProfile);

export default router;
