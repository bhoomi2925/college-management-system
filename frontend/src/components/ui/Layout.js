// src/components/ui/Layout.js
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, BookOpen, FileText } from "lucide-react";
import UserAside from "./userAside"; 

const Layout = ({ children, currentUser, onLogout }) => {
  const navItems = [
    { name: "Dashboard", path: "/", icon: Home },
    { name: "Notes", path: "/notes", icon: BookOpen },
    { name: "PYQs", path: "/pyq", icon: FileText },
    // { name: "Chat", path: "/chat", icon: MessageCircle },
  ];

  return (
   //background grid styles
    <div className="flex h-screen bg-gray-50 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:16px_16px]">
      {/* Main layout */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
          <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
            {/* Logo */}
            <h1 className="text-xl font-bold text-indigo-600">🎓 CollegeHub</h1>

            {/* Navigation + User */}
            <div className="flex items-center space-x-4">
              {/* Navigation Links */}
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-200"
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </NavLink>
                );
              })}

              {/* User Profile Drawer */}
              <UserAside currentUser={currentUser} onLogout={onLogout} />
            </div>
          </nav>
        </header>

        {/* Main Content */}
        {/* The grid background will be visible behind this content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;