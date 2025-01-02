import express from "express";
import {
  createPost,
  getFeedPosts,
  deletePost,
  getSinglePost,
} from "../controllers/post.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.get("/feed", verifyToken, getFeedPosts);
router.get("/post/single", verifyToken, getSinglePost);
router.post("/post/create", verifyToken, createPost);
router.delete("/post/delete", verifyToken, deletePost);

export default router;
