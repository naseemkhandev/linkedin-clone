import Notification from "../models/notification.model.js";
import handleError from "../utils/handleError.js";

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

export const markNotificationAsRead = async (req, res, next) => {
  try {
    const { notificaitonId } = req.body;

    const notificaiton = await Notification.findByIdAndUpdate(
      { _id: notificaitonId, recipient: req.user._id },
      { read: true },
      { new: true }
    );

    if (!notificaiton) return next(handleError(404, "Notificaiton not found!"));

    return res.status(200).json({
      message: "Notifications read successfully",
      data: notificaiton,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteNotification = async (req, res, next) => {
  try {
    const { notificaitonId } = req.body;

    const notificaiton = await Notification.findByIdAndDelete({
      _id: notificaitonId,
      recipient: req.user._id,
    });

    if (!notificaiton) return next(handleError(404, "Notificaiton not found!"));

    return res.status(200).json({
      message: "Notifications had been deleted successfully",
      data: notificaiton,
    });
  } catch (error) {
    next(error);
  }
};
