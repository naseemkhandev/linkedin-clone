import express from "express";
import {
  createPost,
  getFeedPosts,
  deletePost,
  getSinglePost,
  postComment,
  likePost,
} from "../controllers/post.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.get("/feed", verifyToken, getFeedPosts);
router.get("/post/single/:postId", verifyToken, getSinglePost);
router.post("/post/create", verifyToken, createPost);
router.post("/post/comment", verifyToken, postComment);
router.delete("/post/delete", verifyToken, deletePost);
router.post("/post/like", verifyToken, likePost);

export default router;
