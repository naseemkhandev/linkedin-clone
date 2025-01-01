import express from "express";
import { getAuthUser } from "../controllers/user.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.get("/auth-user", verifyToken, getAuthUser);

export default router;
