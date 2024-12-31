import bcrypt from "bcrypt";

import User from "../models/user.model.js";
import handleError from "../utils/handleError.js";

export const register = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    const isUserExist = await User.findOne({ email });
    if (isUserExist) return next(handleError(400, "User already exists"));

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
    });

    const { password: _, ...user } = newUser._doc;

    res
      .status(201)
      .json({ message: "User registered successfully", data: user });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    res.status(200).json({ message: "User logged in successfully" });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    next(error);
  }
};
