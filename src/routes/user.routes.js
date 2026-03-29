import express from "express";
import {
  updateProfile,
  updatePassword,
  getUserProfile,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Protected routes
router.put("/profile", authMiddleware, updateProfile);
router.put("/password", authMiddleware, updatePassword);

// Public route
router.get("/:userId", getUserProfile);

export default router;
