import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-grow text-center px-6 py-20 bg-gradient-to-b from-pink-50 to-white">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Never miss your dose again.
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
          Manage your medication schedule with ease. Stay consistent, stay
          healthy.
        </p>
        <button
  onClick={() =>
    localStorage.getItem("token")
      ? navigate("/dashboard")
      : navigate("/login")
  }
  className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg transition"
>
  Get Started
</button>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Why DoseTrackr?
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          <div className="p-6 rounded-2xl shadow-md border bg-pink-50">
            <h3 className="text-xl font-semibold mb-3">Smart Reminders</h3>
            <p className="text-gray-600">
              Never miss a dose — get timely alerts and track your adherence
              easily.
            </p>
          </div>
          <div className="p-6 rounded-2xl shadow-md border bg-pink-50">
            <h3 className="text-xl font-semibold mb-3">Simple Interface</h3>
            <p className="text-gray-600">
              Clean, intuitive, and mobile-friendly — made for everyone.
            </p>
          </div>
          <div className="p-6 rounded-2xl shadow-md border bg-pink-50">
            <h3 className="text-xl font-semibold mb-3">Health Insights</h3>
            <p className="text-gray-600">
              Visualize your progress and improve consistency over time.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-100 text-gray-700 text-center py-4 mt-auto">
        © {new Date().getFullYear()} DoseTrackr. All rights reserved. Made by Krittika Sen.
      </footer>
    </div>
  );
};

export default Home;







