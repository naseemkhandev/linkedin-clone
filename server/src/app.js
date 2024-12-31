import express from "express";

const app = express();

app.get("/test", (req, res) => res.send("<h1>Server is working 🐳</h1>"));

export default app;
