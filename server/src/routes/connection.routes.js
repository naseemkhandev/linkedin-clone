import express from "express";
import verfiyToken from "../middlewares/verifyToken.middleware.js";
import {
  sendConnectionRequest,
  acceptConnectionRequest,
} from "../controllers/connection.controller.js";
const router = express.Router();

router.post("/connection/request", verfiyToken, sendConnectionRequest);
router.put("/connection/accept", verfiyToken, acceptConnectionRequest);

export default router;
