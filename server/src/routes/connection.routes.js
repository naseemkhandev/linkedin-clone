import express from "express";
import verfiyToken from "../middlewares/verifyToken.middleware.js";
import {
  sendConnectionRequest,
  acceptConnectionRequest,
  rejectConnectionRequest,
  getConnectionRequests,
  getUserConnections,
  getConnectionStatus,
} from "../controllers/connection.controller.js";
const router = express.Router();

router.post("/connection/request", verfiyToken, sendConnectionRequest);
router.put("/connection/accept", verfiyToken, acceptConnectionRequest);
router.put("/connection/reject", verfiyToken, rejectConnectionRequest);
router.get("/requests", verfiyToken, getConnectionRequests);
router.get("/user", verfiyToken, getUserConnections);
router.put("/connection/remove", verfiyToken, getUserConnections);
router.get("/connection/status", verfiyToken, getConnectionStatus);

export default router;
