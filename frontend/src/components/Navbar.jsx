import React, { useState } from "react";
import { Link } from "react-router-dom";
import useDarkMode from "../hooks/useDarkMode";

const Navbar = ({ currentUser }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [theme, toggleTheme] = useDarkMode();

  return (
    <nav className="bg-slate-800 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
             <Link to="/" className="font-bold text-xl tracking-tight">Mern-TaskApp</Link>
          </div>

          <div className="flex items-center gap-4 relative">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full hover:bg-slate-700 transition-colors text-xl"
              title="Toggle Theme"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            <div 
              className="hidden md:block text-right cursor-pointer"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <p className="text-sm font-medium text-white">
                {currentUser?.name || "Guest"} &#9662;
              </p>
              <p className="text-xs text-slate-400">
                {currentUser ? "Signed In" : "Guest"}
              </p>
            </div>

            {isDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 text-black ring-1 ring-black ring-opacity-5 z-50">
                <Link
                  to="/calendar"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Calendar
                </Link>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Update Profile
                </Link>
                <Link
                  to="/forgot-password"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Forgot Password
                </Link>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
