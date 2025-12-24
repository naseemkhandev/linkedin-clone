import { config } from "../config/config.js";
import sendConnectionAcceptedEmail from "../emails/handlers/sendConnectionAcceptedEmail.js";
import ConnectionRequest from "../models/connectionRequest.model.js";
import Notification from "../models/notification.model.js";
import User from "../models/user.model.js";
import handleError from "../utils/handleError.js";

export const sendConnectionRequest = async (req, res, next) => {
  try {
    const { id: recipientId } = req.body;
    const senderId = req.user._id;

    if (recipientId === senderId.toString())
      return next(
        handleError(400, "You can not send connection request to yourself")
      );

    if (req.user.connections.includes(recipientId))
      return next(handleError(400, "You are already connected"));

    const isConnectionAlreadySent = await ConnectionRequest.findOne({
      sender: senderId,
      recipient: recipientId,
      status: "pending",
    });

    if (isConnectionAlreadySent)
      return next(handleError(400, "You already sent a connection request"));

    const connection = await ConnectionRequest.create({
      sender: senderId,
      recipient: recipientId,
    });

    return res.status(201).json({
      message: "Connection request sent successfully",
      data: connection,
    });
  } catch (error) {
    next(error);
  }
};

export const acceptConnectionRequest = async (req, res, next) => {
  try {
    const { id: requestId } = req.body;
    const userId = req.user._id;

    const request = await ConnectionRequest.findById(requestId)
      .populate("sender", "name email username")
      .populate("recipient", "name username");

    if (!request)
      return next(handleError(404, "Connection request not found!"));

    if (request.recipient._id.toString() !== userId.toString())
      return next(
        handleError(401, "You are not authorized to accept this request")
      );

    if (request.status !== "pending")
      return next(
        handleError(401, "This connection has already been processed")
      );

    request.status = "accepted";
    await request.save();

    const senderId = request.sender._id;
    const recipientId = request.recipient._id;

    await User.findByIdAndUpdate(senderId, {
      $addToSet: { connections: recipientId },
    });
    await User.findByIdAndUpdate(recipientId, {
      $addToSet: { connections: senderId },
    });

    await Notification.create({
      recipient: senderId,
      type: "connectionAccepted",
      relatedUser: recipientId,
    });

    const senderEmail = request.sender.email;
    const senderName = request.sender.name;
    const recipientName = request.recipient.name;
    const profileUrl =
      config.clientUrl + "/profile/" + request.recipient.username;

    try {
      await sendConnectionAcceptedEmail(
        senderEmail,
        senderName,
        recipientName,
        profileUrl
      );
    } catch (error) {
      console.log("Email sending failed:", error);
    }

    return res.status(201).json({
      message: "Connection request has been accepted successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

export const rejectConnectionRequest = async (req, res, next) => {
  try {
    const { id: recipientId } = req.body;
    const senderId = req.user._id;

    const request = await ConnectionRequest.findById(recipientId);

    if (request.recipient.toString() !== senderId.toString())
      return next(handleError(403, "Not authorized to reject this request"));

    if (request.status !== "pending")
      return next(handleError(400, "This request has already been processed"));

    request.status = "rejected";
    await request.save();

    res.status(200).json({ message: "Connection request rejected" });
  } catch (error) {
    next(error);
  }
};

export const getConnectionRequests = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const requests = await ConnectionRequest.find({
      recipient: userId,
      status: "pending",
    }).populate("sender", "name username profilePicture headline connections");

    res.status(200).json({
      message: "Connection requests has been fetched successfully",
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserConnections = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const requests = await User.findById(userId).populate(
      "connections",
      "name username profilePicture headline connections"
    );

    res.status(200).json({
      message: "User Connections has been fetched successfully",
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

export const removeConnection = async (req, res, next) => {
  try {
    const { id: recipientId } = req.body;
    const userId = req.user._id;

    await User.findByIdAndUpdate(userId, {
      $pull: { connections: recipientId },
    });
    await User.findByIdAndUpdate(recipientId, {
      $pull: { connections: userId },
    });

    res.status(200).json({
      message: "Connection has been removed fetched successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const getConnectionStatus = async (req, res, next) => {
  try {
    const { id: recipientId } = req.query;
    const userId = req.user._id;

    const currentUser = req.user;
    if (currentUser.connections.includes(recipientId)) {
      return res.status(200).json({ status: "connected" });
    }

    const pendingRequest = await ConnectionRequest.findOne({
      $or: [
        { sender: userId, recipient: recipientId },
        { sender: recipientId, recipient: userId },
      ],
      status: "pending",
    });

    if (pendingRequest) {
      if (pendingRequest.sender.toString() === userId.toString()) {
        return res.json({ status: "pending" });
      } else {
        return res.json({
          status: "received",
          requestId: pendingRequest._id,
        });
      }
    }

    res.status(200).json({ status: "not_connected" });
  } catch (error) {
    next(error);
  }
};
