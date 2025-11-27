import React from "react";

const Navbar = ({ currentUser }) => (
  <nav className="bg-slate-800 text-white shadow-md sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          {/* <div className="bg-indigo-500 p-1.5 rounded-lg font-bold">#</div> */}
          <span className="font-bold text-xl tracking-tight">TaskMaster</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium text-white">
              {currentUser?.name || "Guest"}
            </p>
            <p className="text-xs text-slate-400">
              {currentUser ? "Signed In" : "Guest"}
            </p>
          </div>
          {/* <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold border-2 border-slate-700 shadow-sm">
            {currentUser?.avatar || "?"}
          </div> */}
          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
            className="p-2 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white"
            title="Logout"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
