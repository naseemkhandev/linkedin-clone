export const createPost = async (req, res, next) => {
  try {
    return res.status(201).json({
      message: "Post has been created successfully",
    });
  } catch (error) {
    next(error);
  }
};
