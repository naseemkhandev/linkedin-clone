import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// OTHER IMPORTS
import { config } from "./config/config.js";

// Create express app
const app = express();

// MIDDLEWARES
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);

// ROUTES
app.get("/test", (req, res) => res.send("<h1>Server is working 🐳</h1>"));

export default app;
