import { useQuery } from "@tanstack/react-query";
import { getBookmarks } from "../api/bookmarkApi";
import BlogCard from "../components/BlogCard";
import Loader from "../components/Loader";
import { Bookmark, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Bookmarks() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["bookmarks"],
    queryFn: async () => (await getBookmarks()).data.data,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader />
          <p className="mt-4 text-gray-600">Loading your bookmarks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <Heart className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">Unable to load bookmarks. Please try again later.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const bookmarks = data?.bookmarks || [];
  const pagination = data?.pagination;
  

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-12 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
              <Bookmark className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Your Bookmarks
            </h1>
            <p className="text-xl text-purple-100">
              All your saved posts in one place
            </p>
          </div>
        </div>
      </div>

      {/* Bookmarks Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Saved Posts ({pagination?.totalBookmarks || bookmarks.length})
          </h2>
        </div>

        {bookmarks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bookmarks.map((bookmark: any) => (
              <BlogCard key={bookmark._id} post={bookmark} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <Bookmark className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookmarks yet</h3>
            <p className="text-gray-600 mb-6">
              Start exploring and save posts that interest you!
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <span>Explore Posts</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}