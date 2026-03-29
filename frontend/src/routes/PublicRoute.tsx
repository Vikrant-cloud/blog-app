import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function PublicRoute({ children }: any) {
  const { user } = useContext(AuthContext);
  return user ? <Navigate to="/" /> : children;
}