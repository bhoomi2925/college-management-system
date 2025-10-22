// src/components/ui/Header.js
import React from "react";
import { NavLink } from "react-router-dom";

const Header = ({ currentUser }) => {
  // Determine active link classes
  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-600 text-white shadow-md"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <NavLink to="/" className="text-xl font-bold text-indigo-600">
          🎓 CollegeHub
        </NavLink>

        <div className="flex items-center space-x-4">
          <NavLink to="/" className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/notes" className={navLinkClass}>
            Notes
          </NavLink>
          <NavLink to="/pyq" className={navLinkClass}>
            PYQs
          </NavLink>
          {/* <NavLink to="/chat" className={navLinkClass}>
            Chat
          </NavLink> */}
        </div>
      </nav>
    </header>
  );
};

export default Header;
