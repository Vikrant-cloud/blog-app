import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LogOut, User, BookOpen, BookmarkPlus, Home, Search } from "lucide-react";

export default function Navbar() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
            >
              <BookOpen className="w-8 h-8 text-purple-600" />
              <span>BlogApp</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search - Available for all users */}
            <Link 
              to="/search" 
              className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
            >
              <Search size={18} />
              <span className="hidden sm:inline">Search</span>
            </Link>

            {user ? (
              <>
                <Link 
                  to="/" 
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
                >
                  <Home size={18} />
                  <span className="hidden sm:inline">Home</span>
                </Link>

                <Link 
                  to="/create" 
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
                >
                  <BookmarkPlus size={18} />
                  <span className="hidden sm:inline">Create</span>
                </Link>

                <Link 
                  to="/bookmarks" 
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
                >
                  <BookmarkPlus size={18} />
                  <span className="hidden sm:inline">Bookmarks</span>
                </Link>

                <Link 
                  to="/profile" 
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
                >
                  <User size={18} />
                  <span className="hidden sm:inline">Profile</span>
                </Link>

                <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                  <span className="text-sm font-medium text-gray-700">
                    {user.name || user.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 px-3 py-2 rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-200"
                  >
                    <LogOut size={18} />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/login" 
                  className="px-4 py-2 text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}