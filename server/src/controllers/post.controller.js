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
