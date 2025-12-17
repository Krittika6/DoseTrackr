import { Toaster } from "react-hot-toast";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import MedicineDashboard from "./pages/MedicineDashboard";
const App = () => {
  return (
  <>
    <Toaster position="top-center" />
    <Router>
      {/* Navbar should appear on all pages */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/medicines" element={<MedicineDashboard />} />
      </Routes>
    </Router>
  </>
  );
};

export default App;










