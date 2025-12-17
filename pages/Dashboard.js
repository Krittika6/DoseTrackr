import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUser({ name: payload.name, email: payload.email });
    } catch (error) {
      console.error("Invalid token:", error);
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="flex flex-col min-h-screen bg-pink-50">
      <div className="flex flex-col items-center justify-center flex-grow text-center px-6 py-16">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Welcome, {user.name || "User"}!
        </h1>
        <p className="text-lg text-gray-700 mb-6">
         You are logged in from this E-mail: <span className="font-medium">{user.email}</span>
         <br></br>
         Please go to <b>Medicines</b> to view your medicines and keep track of them.
         <br></br>
         Thank you for using this website.
        </p>
      </div>

      <footer className="bg-pink-100 text-gray-700 text-center py-4 mt-auto">
        © {new Date().getFullYear()} DoseTrackr. All rights reserved. Made by Krittika Sen.
      </footer>
    </div>
  );
};

export default Dashboard;



