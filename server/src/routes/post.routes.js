import express from "express";
import { createPost, getFeedPosts } from "../controllers/post.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.post("/post/create", verifyToken, createPost);
router.get("/feed", verifyToken, getFeedPosts);

export default router;
