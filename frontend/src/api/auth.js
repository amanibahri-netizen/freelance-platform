// src/api/auth.js
import axios from "axios";

const API_URL = "https://your-api.com"; // Remplacer par votre backend

export const login = async (email, password) => {
  const res = await axios.post(`${API_URL}/login`, { email, password });
  if (res.data.token) localStorage.setItem("token", res.data.token);
  return res.data;
};

export const register = async (data) => {
  const res = await axios.post(`${API_URL}/register`, data);
  return res.data;
};

export const getCurrentUser = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  return JSON.parse(atob(token.split(".")[1])); // Décoder JWT
};

export const logout = () => localStorage.removeItem("token");