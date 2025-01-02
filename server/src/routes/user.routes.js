import express from "express";
import {
  getAuthUser,
  getSuggestedConnections,
  getUserProfile,
  updateUserProfile,
} from "../controllers/user.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.get("/user/auth-user", verifyToken, getAuthUser);
router.get("/suggestions", verifyToken, getSuggestedConnections);
router.get("/user/:username", verifyToken, getUserProfile);
router.put("/user/update/profile", verifyToken, updateUserProfile);

export default router;
