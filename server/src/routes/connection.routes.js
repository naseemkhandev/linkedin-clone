import express from "express";
import verfiyToken from "../middlewares/verifyToken.middleware.js";
import {
  sendConnectionRequest,
  acceptConnectionRequest,
  rejectConnectionRequest,
  getConnectionRequests,
} from "../controllers/connection.controller.js";
const router = express.Router();

router.post("/connection/request", verfiyToken, sendConnectionRequest);
router.put("/connection/accept", verfiyToken, acceptConnectionRequest);
router.put("/connection/reject", verfiyToken, rejectConnectionRequest);
router.get("/", verfiyToken, getConnectionRequests);

export default router;
