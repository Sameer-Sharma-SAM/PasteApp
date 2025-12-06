import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-screen bg-gray-900 border-b border-gray-700 px-10 py-5 flex items-center justify-between shadow-md">
      
      {/* LOGO */}
      <h1 className="text-3xl font-bold tracking-wide text-white">
        Paste<span className="text-blue-500">App</span>
      </h1>

      {/* NAV LINKS */}
      <div className="flex gap-10 text-xl font-medium">

        <NavLink
          to="/"
          className={({ isActive }) =>
            `transition hover:text-blue-400 ${
              isActive ? "text-blue-500 font-bold" : "text-gray-300"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/paste"
          className={({ isActive }) =>
            `transition hover:text-blue-400 ${
              isActive ? "text-blue-500 font-bold" : "text-gray-300"
            }`
          }
        >
          All Paste
        </NavLink>

      </div>
    </nav>
  );
};

export default Navbar;
