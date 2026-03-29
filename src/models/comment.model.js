import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    text: String,
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    parentComment: { type: mongoose.Schema.Types.ObjectId, ref: "Comment", default: null },
    depth: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentSchema);