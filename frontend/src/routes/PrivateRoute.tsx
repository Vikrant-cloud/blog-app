import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function PrivateRoute({ children }: any) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}