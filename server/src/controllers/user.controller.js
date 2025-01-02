import User from "../models/user.model.js";
import handleError from "../utils/handleError.js";

export const getAuthUser = async (req, res, next) => {
  try {
    const user = req.user;
    return res.status(200).json({
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const getSuggestedConnections = async (req, res, next) => {
  try {
    const user = req.user;
    const suggestedUsers = await User.aggregate([
      { $match: { _id: { $ne: user._id, $nin: user.connections } } },
      { $sample: { size: 5 } },
      { $project: { name: 1, username: 1, email: 1, headline: 1 } },
    ]);

    return res.status(200).json({
      message: "Suggested connections fetched successfully",
      data: suggestedUsers,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = async (req, res, next) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username }).select("-password");
    if (!user) return next(handleError(404, "User not found"));

    return res.status(200).json({
      message: "User profile fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      "name",
      "username",
      "headline",
      "about",
      "location",
      "profilePicture",
      "bannerImg",
      "skills",
      "experience",
      "education",
    ];

    const updatedData = {};

    for (const field of allowedFields) {
      if (req.body[field]) {
        updatedData[field] = req.body[field];
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updatedData },
      { new: true }
    ).select("-password");

    return res.status(200).json({
      message: "User profile updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
