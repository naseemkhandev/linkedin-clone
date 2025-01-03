import express from "express";
import verifyToken from "../middlewares/verifyToken.middleware.js";
import { getAllNotifications } from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/", verifyToken, getAllNotifications);

export default router;
