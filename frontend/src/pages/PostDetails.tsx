import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPost } from "../api/postApi";
import { getComments, addComment, deleteComment } from "../api/commentApi";
import { likePost } from "../api/postApi";
import { toggleBookmark } from "../api/bookmarkApi";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { 
  Heart, MessageCircle, Bookmark, Share2, Calendar, User, 
  Send, ArrowLeft, Edit 
} from "lucide-react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader.tsx";
import CommentItem from "../components/CommentItem.tsx";

export default function PostDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [comment, setComment] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const { data: post, isLoading: postLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => (await getPost(id!)).data.data,
    enabled: !!id,
  });

  const { data: commentsData, isLoading: commentsLoading } = useQuery({
    queryKey: ["comments", id],
    queryFn: async () => (await getComments(id!)).data.data,
    enabled: !!id,
  });

  const comments = commentsData?.comments || [];

  const likeMutation = useMutation({
    mutationFn: () => likePost(id!),
    onSuccess: (response) => {
      setIsLiked(response.data.data.liked);
      queryClient.invalidateQueries({ queryKey: ["post", id] });
    },
  });

  const bookmarkMutation = useMutation({
    mutationFn: () => toggleBookmark(id!),
    onSuccess: () => {
      setIsBookmarked(!isBookmarked);
    },
  });

  const commentMutation = useMutation({
    mutationFn: (text: string) => addComment({ postId: id!, text }),
    onSuccess: () => {
      setComment("");
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
    },
  });

  const replyMutation = useMutation({
    mutationFn: ({ parentCommentId, text }: { parentCommentId: string; text: string }) => 
      addComment({ postId: id!, text, parentCommentId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: (commentId: string) => deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
    },
  });

  const handleLike = () => {
    if (user) likeMutation.mutate();
  };

  const handleBookmark = () => {
    if (user) bookmarkMutation.mutate();
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim() && user) {
      commentMutation.mutate(comment);
    }
  };

  const handleReply = (parentCommentId: string, text: string) => {
    if (user && text.trim()) {
      replyMutation.mutate({ parentCommentId, text });
    }
  };

  const handleDeleteComment = (commentId: string) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      deleteCommentMutation.mutate(commentId);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: post?.title,
        text: post?.content?.slice(0, 100),
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  if (postLoading || commentsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader />
          <p className="mt-4 text-gray-600">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Post not found</h2>
          <Link 
            to="/" 
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            to="/" 
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Posts</span>
          </Link>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Post Content */}
        <article className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          {/* Cover Image */}
          {post.image && (
            <div className="w-full h-64 md:h-96 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 md:p-8">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Author Info & Date */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <User size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {post.author?.name || 'Anonymous Author'}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleLike}
                  disabled={!user}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isLiked
                      ? 'bg-red-50 text-red-600'
                      : 'bg-gray-50 text-gray-600 hover:bg-red-50 hover:text-red-600'
                  } ${!user ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Heart size={18} className={isLiked ? 'fill-current' : ''} />
                  <span>{post.likes?.length || 0}</span>
                </button>

                <button
                  onClick={handleBookmark}
                  disabled={!user}
                  className={`p-2 rounded-lg transition-colors ${
                    isBookmarked
                      ? 'bg-purple-50 text-purple-600'
                      : 'bg-gray-50 text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                  } ${!user ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Bookmark size={18} className={isBookmarked ? 'fill-current' : ''} />
                </button>

                <button
                  onClick={handleShare}
                  className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Share2 size={18} />
                </button>

                {user && post.author?._id === user._id && (
                  <Link
                    to={`/edit/${post._id}`}
                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Edit size={18} />
                  </Link>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              {post.content.split('\n').map((paragraph: string, index: number) => (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t">
                {post.tags.map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-50 text-purple-600 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <MessageCircle className="mr-2 text-purple-600" />
            Comments ({commentsData?.pagination?.totalComments || 0})
          </h2>

          {/* Add Comment Form */}
          {user ? (
            <form onSubmit={handleComment} className="mb-8">
              <div className="flex space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User size={16} className="text-purple-600" />
                </div>
                <div className="flex-1">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts..."
                    className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={3}
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={!comment.trim() || commentMutation.isPending}
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={16} />
                      <span>{commentMutation.isPending ? 'Posting...' : 'Post Comment'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-gray-600">
                <Link to="/login" className="text-purple-600 hover:underline font-medium">
                  Login
                </Link>{" "}
                to join the conversation
              </p>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {comments && comments.length > 0 ? (
              comments.map((comment: any) => (
                <CommentItem
                  key={comment._id}
                  comment={comment}
                  onDelete={handleDeleteComment}
                  onReply={handleReply}
                />
              ))
            ) : (
              <div className="text-center py-8">
                <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No comments yet. Be the first to share your thoughts!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}