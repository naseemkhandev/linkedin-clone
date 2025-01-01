import jwt from "jsonwebtoken";

import handleError from "../utils/handleError.js";
import { config } from "../config/config.js";
import User from "../models/user.model.js";

const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;

    if (!token) return next(handleError(401, "Unauthorized access"));

    jwt.verify(token, config.jwtSecret, async (err, user) => {
      if (err) return next(handleError(401, "Token is not valid"));

      const authUser = await User.findById(user.userId).select("-password");
      req.user = authUser;
      next();
    });
  } catch (error) {
    next(error);
  }
};

export default verifyToken;
