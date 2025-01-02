import express from "express";
import { createPost } from "../controllers/post.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.post("/post/create", verifyToken, createPost);

export default router;
