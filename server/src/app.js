import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

// OTHER IMPORTS
import { config } from "./config/config.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

// ROUTE IMPORTS
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";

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
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/posts", postRoutes);

// ERROR HANDLING
app.use(errorHandler);

export default app;
