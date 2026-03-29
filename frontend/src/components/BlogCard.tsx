import type { Post } from "../types/posts.ts";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Bookmark, User, Calendar } from "lucide-react";
import { useState } from "react";
import { likePost } from "../api/postApi";
import { toggleBookmark } from "../api/bookmarkApi";
import { useAuth } from "../hooks/useAuth";

export default function BlogCard({ post }: { post: Post }) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(post.likes?.includes(user?._id) || false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [isLiking, setIsLiking] = useState(false);
  const [isBookmarking, setIsBookmarking] = useState(false);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user || isLiking) return;

    setIsLiking(true);
    try {
      await likePost(post._id);
      const newIsLiked = !isLiked;
      setIsLiked(newIsLiked);
      setLikesCount(newIsLiked ? likesCount + 1 : likesCount - 1);
    } catch (error) {
      console.error("Failed to like post:", error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user || isBookmarking) return;

    setIsBookmarking(true);
    try {
      await toggleBookmark(post._id);
      setIsBookmarked(!isBookmarked);
    } catch (error) {
      console.error("Failed to bookmark post:", error);
    } finally {
      setIsBookmarking(false);
    }
  };

  return (
    <Link to={`/post/${post._id}`} className="block group">
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200">
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=200&fit=crop'}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content Section */}
        <div className="p-6">
          {/* Title */}
          <h2 className="font-bold text-xl text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors duration-200">
            {post.title}
          </h2>

          {/* Excerpt */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
            {post.content?.slice(0, 120) || 'No content available...'}...
          </p>

          {/* Author Info */}
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
              <User size={16} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {post.author?.name || 'Anonymous Author'}
              </p>
              <p className="text-xs text-gray-500 flex items-center">
                <Calendar size={12} className="mr-1" />
                {new Date(post.createdAt || Date.now()).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Engagement Bar */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              {/* Like Button */}
              <button
                onClick={handleLike}
                disabled={!user || isLiking}
                className={`flex items-center space-x-1 text-sm transition-all duration-200 ${
                  isLiked 
                    ? 'text-red-600 hover:text-red-700' 
                    : 'text-gray-500 hover:text-red-600'
                } ${!user ? 'opacity-50 cursor-not-allowed' : ''} ${isLiking ? 'animate-pulse' : ''}`}
              >
                <Heart 
                  size={16} 
                  className={isLiked ? 'fill-current' : ''} 
                />
                <span>{likesCount}</span>
              </button>

              {/* Comments */}
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <MessageCircle size={16} />
                <span>{post.comments?.length || 0}</span>
              </div>
            </div>

            {/* Bookmark Button */}
            <button
              onClick={handleBookmark}
              disabled={!user || isBookmarking}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isBookmarked
                  ? 'text-purple-600 bg-purple-50 hover:bg-purple-100'
                  : 'text-gray-400 hover:text-purple-600 hover:bg-purple-50'
              } ${!user ? 'opacity-50 cursor-not-allowed' : ''} ${isBookmarking ? 'animate-pulse' : ''}`}
            >
              <Bookmark 
                size={16} 
                className={isBookmarked ? 'fill-current' : ''} 
              />
            </button>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.slice(0, 3).map((tag: string, index: number) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded-full"
                >
                  #{tag}
                </span>
              ))}
              {post.tags.length > 3 && (
                <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-full">
                  +{post.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}