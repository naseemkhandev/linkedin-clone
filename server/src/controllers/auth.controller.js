import bcrypt from "bcrypt";

import { config } from "../config/config.js";
import sendWelcomeEmail from "../emails/handlers/sendWelcomeEmail.js";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";
import handleError from "../utils/handleError.js";

export const register = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    const isEmailExist = await User.findOne({ email });
    if (isEmailExist) return next(handleError(400, "User already exists"));

    const isUsernameExist = await User.findOne({ username });
    if (isUsernameExist)
      return next(handleError(400, "Username already taken"));

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
    });

    const { password: _, ...user } = newUser._doc;
    const token = generateToken(user, res);

    res.status(201).json({
      message: "User registered successfully",
      data: { ...user, token },
    });

    //  sending welcome email
    try {
      const profileUrl = `${config.clientUrl}/profile/${user.username}`;
      await sendWelcomeEmail(user.name, user.email, profileUrl);
    } catch (error) {
      next(handleError(500, "Error sending welcome email"));
    }
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const isUserExist = await User.findOne({ email });
    if (!isUserExist) return next(handleError(400, "Wrong credentials"));

    const isPasswordValid = await bcrypt.compare(
      password,
      isUserExist.password
    );
    if (!isPasswordValid) return next(handleError(400, "Wrong credentials"));

    const { password: _, ...user } = isUserExist._doc;
    const token = generateToken(user, res);

    res.status(201).json({
      message: "User logged in successfully",
      data: { ...user, token },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token").status(200).json({
      message: "User logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};
