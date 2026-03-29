import { User, Trash2, MessageCircle, Send } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";

interface CommentItemProps {
  comment: any;
  onDelete?: (commentId: string) => void;
  onReply?: (parentCommentId: string, text: string) => void;
  level?: number;
}

export default function CommentItem({ comment, onDelete, onReply, level = 0 }: CommentItemProps) {
  const { user } = useAuth();
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleDelete = () => {
    if (onDelete && window.confirm("Are you sure you want to delete this comment?")) {
      onDelete(comment._id);
    }
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyText.trim() && onReply) {
      onReply(comment._id, replyText);
      setReplyText("");
      setIsReplying(false);
    }
  };

  const marginLeft = level > 0 ? `${level * 2}rem` : '0';

  return (
    <div className={`${level > 0 ? 'ml-8 border-l-2 border-gray-100 pl-4' : ''}`} style={{ marginLeft }}>
      <div className="flex space-x-3">
        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
          <User size={16} className="text-purple-600" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="font-medium text-gray-900">
                {comment.userId?.name || 'Anonymous'}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(comment.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {user && comment.depth < 5 && (
                <button
                  onClick={() => setIsReplying(!isReplying)}
                  className="p-1 text-purple-600 hover:bg-purple-50 rounded transition-colors"
                  title="Reply"
                >
                  <MessageCircle size={14} />
                </button>
              )}
              {user && comment.userId?._id === user._id && (
                <button
                  onClick={handleDelete}
                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed">
            {comment.text}
          </p>

          {/* Reply Form */}
          {isReplying && (
            <form onSubmit={handleReply} className="mt-4">
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User size={12} className="text-purple-600" />
                </div>
                <div className="flex-1">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={`Reply to ${comment.userId?.name || 'Anonymous'}...`}
                    className="w-full p-2 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                    rows={2}
                  />
                  <div className="mt-2 flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsReplying(false);
                        setReplyText("");
                      }}
                      className="px-3 py-1 text-gray-600 hover:text-gray-800 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!replyText.trim()}
                      className="flex items-center space-x-1 px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    >
                      <Send size={12} />
                      <span>Reply</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
          
          {/* Nested replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4 space-y-4">
              {comment.replies.map((reply: any) => (
                <CommentItem
                  key={reply._id}
                  comment={reply}
                  onDelete={onDelete}
                  onReply={onReply}
                  level={level + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
