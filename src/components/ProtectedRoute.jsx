import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = !!localStorage.getItem("token"); // use the same key as in Login.jsx

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
