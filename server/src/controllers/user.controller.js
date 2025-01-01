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
