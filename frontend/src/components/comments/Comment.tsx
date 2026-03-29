import type { CommentType } from "../../types/comment";
import CommentInput from "./CommentInput";
import { useState } from "react";

export default function Comment({
  comment,
  onReply,
}: {
  comment: CommentType;
  onReply: any;
}) {
  const [showReply, setShowReply] = useState(false);

  return (
    <div className="ml-4 mt-4 border-l pl-4">
      <p className="font-semibold">{comment.userId.name}</p>
      <p>{comment.text}</p>

      <button
        className="text-blue-500 text-sm"
        onClick={() => setShowReply(!showReply)}
      >
        Reply
      </button>

      {showReply && (
        <CommentInput
          onSubmit={(text: string) =>
            onReply(comment._id, text)
          }
        />
      )}

      {comment.replies?.map((r) => (
        <Comment key={r._id} comment={r} onReply={onReply} />
      ))}
    </div>
  );
}