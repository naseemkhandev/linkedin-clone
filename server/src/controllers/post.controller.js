import cloudinary from "../config/cloudinary.config.js";
import Post from "../models/post.model.js";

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
    const feedPosts = await Post.find({
      author: { $in: req.user.connections },
    })
      .populate("author", "name username profilePicute headline")
      .populate("comments.user", "name profilePicute")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Feed posts has been fetched successfully",
      data: feedPosts,
    });
  } catch (error) {
    next(error);
  }
};
