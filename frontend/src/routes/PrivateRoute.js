// src/routes/PrivateRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../api/auth";

export default function PrivateRoute({ children }) {
  return getCurrentUser() ? children : <Navigate to="/" />;
}