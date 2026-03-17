// src/Component/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/" replace />; // not logged in
  if (!allowedRoles.includes(role)) return <Navigate to="/" replace />; // role not allowed

  return children; // allowed
}

export default ProtectedRoute;