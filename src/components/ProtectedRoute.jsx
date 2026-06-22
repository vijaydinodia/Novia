import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (user && token) {
    return children;
  }

  if (!user) {
    return <Navigate to="/signup" />;
  }

  return <Navigate to="/login" />;
};

export default ProtectedRoute;
