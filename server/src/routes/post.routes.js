import express from "express";
import {
  createPost,
  getFeedPosts,
  deletePost,
} from "../controllers/post.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.get("/feed", verifyToken, getFeedPosts);
router.post("/post/create", verifyToken, createPost);
router.delete("/post/delete", verifyToken, deletePost);

export default router;
