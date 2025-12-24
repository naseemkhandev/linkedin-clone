import cloudinary from "../config/cloudinary.config.js";
import { config } from "../config/config.js";
import sendCommentNotificationEmail from "../emails/handlers/sendCommentNotificationEmail.js";
import Notification from "../models/notification.model.js";
import Post from "../models/post.model.js";
import handleError from "../utils/handleError.js";

export const createPost = async (req, res, next) => {
  try {
    const { content, image } = req.body;
    let imageUrl = "";

    if (image) {
      const result = await cloudinary.uploader.upload(image);
      imageUrl = result.secure_url;
    }

    const post = await Post.create({
      author: req.user._id,
      content,
      image: imageUrl,
    });

    return res.status(201).json({
      message: "Post has been created successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const getFeedPosts = async (req, res, next) => {
  try {
    const query =
      req.user.connections.length > 0
        ? { author: { $in: [...req.user.connections, req.user._id] } }
        : {};

    const feedPosts = await Post.find(query)
      .populate("author", "name username profilePicute headline")
      .populate("comments.user", "name profilePicute")
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json({
      message: "Feed posts have been fetched successfully",
      data: feedPosts,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const postId = req.body.id;

    const post = await Post.findById(postId);
    if (!post) return next(handleError(404, "Post not found!"));

    if (post.author.toString() !== userId.toString())
      return next(
        handleError(401, "You are not authorized to delete this post")
      );

    if (post.image) {
      const postImageId = post.image.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(postImageId);
    }

    await Post.findByIdAndDelete(postId);

    return res.status(200).json({
      message: "Post has been deleted successfully",
      data: "",
    });
  } catch (error) {
    next(error);
  }
};

export const getSinglePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.postId)
      .populate("author", "username name profilePicture headline")
      .populate("comments.user", "profilePicture name username headline");
    if (!post) return next(handleError(404, "Post not found!"));

    return res.status(200).json({
      message: "Single Post has been fetched successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const postComment = async (req, res, next) => {
  try {
    const { postId, comment } = req.body;

    const post = await Post.findByIdAndUpdate(
      postId,
      { $push: { comments: { content: comment, user: req.user._id } } },
      { new: true }
    ).populate("author", "name username name profilePicture headline");
    if (!post) return next(handleError(404, "Post not found!"));

    if (req.user._id.toString() !== post.author.toString()) {
      await Notification.create({
        recipient: post.author,
        type: "comment",
        relatedUser: req.user._id,
        relatedPost: postId,
      });

      try {
        const postUrl = config.clientUrl + "/post/" + postId;
        await sendCommentNotificationEmail(
          post.author.email,
          post.author.name,
          req.user._id,
          postUrl,
          comment
        );
      } catch (error) {
        console.log("Email sending failed:", error);
      }
    }

    return res.status(200).json({
      message: "You Commented on Post has been fetched successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const likePost = async (req, res, next) => {
  try {
    const { postId } = req.body;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) return next(handleError(404, "Post not found!"));

    if (post.likes.includes(userId)) {
      post.likes = post.likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      post.likes.push(userId);

      if (post.author.toString() !== userId.toString()) {
        await Notification.create({
          recipient: post.author,
          type: "like",
          relatedUser: userId,
          relatedPost: postId,
        });
      }
    }
    await post.save();

    return res.status(200).json({
      message: "Post has been liked successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
};
