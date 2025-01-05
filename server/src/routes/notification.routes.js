import express from "express";
import verifyToken from "../middlewares/verifyToken.middleware.js";
import {
  getAllNotifications,
  markNotificationAsRead,
  deleteNotification,
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/", verifyToken, getAllNotifications);
router.put("/notification/read", verifyToken, markNotificationAsRead);
router.delete("/notification/delete", verifyToken, deleteNotification);

export default router;
