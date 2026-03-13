import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import FreelancerDashboard from "./pages/freelancer/Dashboard";
import PMEDashboard from "./pages/pme/Dashboard";
import PrivateRoute from "./routes/PrivateRoute";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/freelancer"
          element={
            <PrivateRoute>
              <FreelancerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/pme"
          element={
            <PrivateRoute>
              <PMEDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}
export default App;
