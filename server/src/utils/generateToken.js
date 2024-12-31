import jwt from "jsonwebtoken";

import { config } from "../config/config.js";

const generateToken = (user, res) => {
  const token = jwt.sign({ id: user._id }, config.jwtSecret, {
    expiresIn: "15d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: config.env === "production",
    sameSite: config.env === "production" && "None",
    expiresIn: 15 * 24 * 60 * 60 * 1000,
  });

  return token;
};

export default generateToken;
