// src/components/Navbar.jsx
import React from "react";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="fixed top-0 left-0 w-full bg-green-600 text-white px-6 py-4 flex justify-between items-center shadow-md z-50">
      {/* Logo */}
      <div className="text-2xl font-bold">HabitVista</div>

      {/* Right Side */}
      <div>
        {user ? (
          <div className="flex items-center space-x-4">
            <span className="text-lg">
              Hello, <strong>{user.username}</strong>
            </span>
            <button
              onClick={onLogout}
              className="bg-white text-green-600 px-3 py-1 rounded hover:bg-gray-100 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <span className="text-lg">Welcome, Guest</span>
        )}
      </div>
    </nav>
  );
}
