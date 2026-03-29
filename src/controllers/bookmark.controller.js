import Bookmark from "../models/bookmark.model.js";
import Post from "../models/post.model.js";
import { ApiError } from "../utils/ApiError.js";

export const toggleBookmark = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    const post = await Post.findById(postId);
    if (!post) {
      throw new ApiError(404, "Post not found");
    }

    const exists = await Bookmark.findOne({ userId, postId });

    if (exists) {
      await exists.deleteOne();
      res.status(200).json({
        success: true,
        message: "Bookmark removed successfully",
        data: { bookmarked: false },
      });
    } else {
      await Bookmark.create({ userId, postId });
      res.status(201).json({
        success: true,
        message: "Post bookmarked successfully",
        data: { bookmarked: true },
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getBookmarks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const bookmarks = await Bookmark.find({ userId: req.user.id })
      .populate({
        path: "postId",
        populate: {
          path: "author",
          select: "name avatar",
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Bookmark.countDocuments({ userId: req.user.id });
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      message: "Bookmarks retrieved successfully",
      data: {
        bookmarks: bookmarks.map(bookmark => bookmark.postId),
        pagination: {
          currentPage: page,
          totalPages,
          totalBookmarks: total,
          limit,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};