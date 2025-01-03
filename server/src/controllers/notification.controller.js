import Notification from "../models/notification.model.js";

export const getAllNotifications = async (req, res, next) => {
  try {
    const notificaitons = await Notification.find({ recipient: req.user._id })
      .populate("relatedUser", "username name profilePicture")
      .populate("relatedPost", "content image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Notifications fetched successfully",
      data: notificaitons.length ? notificaitons : [],
    });
  } catch (error) {
    next(error);
  }
};
