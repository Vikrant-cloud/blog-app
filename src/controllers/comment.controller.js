import Comment from "../models/comment.model.js";
import { ApiError } from "../utils/ApiError.js";

export const addComment = async (req, res, next) => {
  try {
    const { text, postId, parentCommentId } = req.body;

    if (!text || !postId) {
      throw new ApiError(400, "Text and postId are required");
    }

    let depth = 0;

    if (parentCommentId) {
      const parent = await Comment.findById(parentCommentId);
      if (!parent) {
        throw new ApiError(404, "Parent comment not found");
      }
      depth = parent.depth + 1;

      if (depth > 5) {
        throw new ApiError(400, "Max comment depth reached");
      }
    }

    const comment = await Comment.create({
      text,
      postId,
      userId: req.user.id,
      parentComment: parentCommentId || null,
      depth,
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate("userId", "name avatar")
      .populate("parentComment", "text userId");

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: populatedComment,
    });
  } catch (error) {
    next(error);
  }
};

export const getComments = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const comments = await Comment.find({ postId: req.params.postId })
      .populate("userId", "name avatar")
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit);

    const total = await Comment.countDocuments({ postId: req.params.postId });
    const totalPages = Math.ceil(total / limit);

    const map = {};
    const roots = [];

    comments.forEach((c) => (map[c._id] = { ...c._doc, replies: [] }));

    comments.forEach((c) => {
      if (c.parentComment) {
        map[c.parentComment]?.replies.push(map[c._id]);
      } else {
        roots.push(map[c._id]);
      }
    });

    res.status(200).json({
      success: true,
      message: "Comments retrieved successfully",
      data: {
        comments: roots,
        pagination: {
          currentPage: page,
          totalPages,
          totalComments: total,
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

export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      throw new ApiError(404, "Comment not found");
    }

    if (comment.userId.toString() !== req.user.id) {
      throw new ApiError(403, "Not authorized to delete this comment");
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};