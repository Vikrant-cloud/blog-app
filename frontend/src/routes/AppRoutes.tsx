import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PostDetails from "../pages/PostDetails";
import CreatePost from "../pages/CreatePost";
import Bookmarks from "../pages/Bookmarks";
import EditProfile from "../pages/EditProfile";
import Search from "../pages/Search";

import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={<PublicRoute><Login /></PublicRoute>}
      />

      <Route
        path="/register"
        element={<PublicRoute><Register /></PublicRoute>}
      />

      <Route path="/post/:id" element={<PostDetails />} />
      <Route path="/search" element={<Search />} />

      <Route
        path="/create"
        element={<PrivateRoute><CreatePost /></PrivateRoute>}
      />

      <Route
        path="/bookmarks"
        element={<PrivateRoute><Bookmarks /></PrivateRoute>}
      />

      <Route
        path="/profile"
        element={<PrivateRoute><EditProfile /></PrivateRoute>}
      />
    </Routes>
  );
}