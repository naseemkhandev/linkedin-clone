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
import notificationRoutes from "./routes/notification.routes.js";
import connectionRoutes from "./routes/connection.routes.js";

// Create express app
const app = express();

// MIDDLEWARES
app.use(express.json({ limit: "5mb" }));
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
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/connections", connectionRoutes);

// ERROR HANDLING
app.use(errorHandler);

export default app;
