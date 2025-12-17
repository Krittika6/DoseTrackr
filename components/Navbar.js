// src/components/Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-pink-200 shadow-md py-4 px-8 flex justify-between items-center">
      <Link
        to="/"
        className="text-2xl font-bold text-pink-600 hover:text-pink-700 transition"
      >
        DoseTrackr
      </Link>

      <div className="flex space-x-6 text-gray-700 font-medium">
        <Link to="/" className="hover:text-pink-600">
          Home
        </Link>
        {token ? (
          <>
            <Link to="/dashboard" className="hover:text-pink-600">
              Dashboard
            </Link>
            {token && (
  <Link to="/medicines" className="hover:text-pink-600">
    Medicines
  </Link>
)}
            <button
              onClick={handleLogout}
              className="hover:text-pink-600 font-semibold"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-pink-600">
              Login
            </Link>
            <Link to="/register" className="hover:text-pink-600">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;





