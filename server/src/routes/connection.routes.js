import express from "express";
import verfiyToken from "../middlewares/verifyToken.middleware.js";
import { sendConnectionRequest } from "../controllers/connection.controller.js";
const router = express.Router();

router.post("/connection/request", verfiyToken, sendConnectionRequest);

export default router;
