import ConnectionRequest from "../models/connectionRequest.model.js";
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
      sender: req.user._id,
      recipient: recipientId,
      status: "pending",
    });

    if (isConnectionAlreadySent)
      return next(handleError(400, "You already sent a connection request"));

    const connection = await ConnectionRequest.create({
      sender: req.user._id,
      recipient: recipientId,
    });

    return res.status(201).json({
      message: "Connection request has been sent successfully",
      data: connection,
    });
  } catch (error) {
    next(error);
  }
};
