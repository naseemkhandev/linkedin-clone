import User from "../models/user.model.js";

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
      { $project: { name: 1, username: 1, email: 1, headline: 1 } }
    ]);

    return res.status(200).json({
      message: "Suggested connections fetched successfully",
      data: suggestedUsers,
    });
  } catch (error) {
    next(error);
  }
};