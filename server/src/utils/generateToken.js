import jwt from "jsonwebtoken";

import { config } from "../config/config.js";

const generateToken = (user, res) => {
  const token = jwt.sign({ userId: user._id }, config.jwtSecret, {
    expiresIn: "3d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    expiresIn: 3 * 24 * 60 * 60 * 1000,
    sameSite: "strict",
    secure: config.env === "production",
  });

  return token;
};

export default generateToken;
