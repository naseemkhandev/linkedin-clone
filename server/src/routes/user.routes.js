import express from "express";
import {
  getAuthUser,
  getSuggestedConnections,
} from "../controllers/user.controller.js";
import verifyToken from "../middlewares/verifyToken.middleware.js";

const router = express.Router();

router.get("/auth-user", verifyToken, getAuthUser);
router.get("/suggestions", verifyToken, getSuggestedConnections);

export default router;
