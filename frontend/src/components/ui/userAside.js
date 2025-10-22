// src/components/UserAside.js
import React, { useState, useEffect, useRef } from "react";
import { LogOut } from "lucide-react";

const UserAside = ({ currentUser, onLogout }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const drawerRef = useRef();

  // Helper to get the display name, prioritizing 'name' then 'displayName'
  const getUserName = () => currentUser?.name || currentUser?.displayName || "User";

  // Helper to get the initial for the avatar fallback
  const getInitial = () => {
    const name = getUserName();
    return name && name !== "User" ? name[0].toUpperCase() : "?";
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleImageError = () => setImageError(true);

  return (
    <div className="relative">
      {/* Avatar trigger */}
      {currentUser?.photoURL && !imageError ? (
        <img
          src={currentUser.photoURL}
          alt={getUserName()}
          className="h-10 w-10 rounded-full cursor-pointer border-2 border-indigo-500 object-cover hover:scale-105 transition-transform"
          onClick={() => setDrawerOpen(true)}
          onError={handleImageError}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div
          onClick={() => setDrawerOpen(true)}
          className="h-10 w-10 rounded-full cursor-pointer border-2 border-indigo-500 bg-indigo-500 text-white flex items-center justify-center text-lg font-bold hover:scale-105 transition-transform"
        >
          {getInitial()}
        </div>
      )}

      {/* Drawer */}
      {drawerOpen && (
        <div
          ref={drawerRef}
          className="fixed top-0 right-0 w-80 h-screen bg-black/70 backdrop-blur-md text-white shadow-2xl border-l border-gray-800 z-50 flex flex-col items-center p-6 animate-slide-in"
        >
          {/* Profile Section */}
          <div className="flex flex-col items-center flex-1">
            {currentUser?.photoURL && !imageError ? (
              <img
                src={currentUser.photoURL}
                alt={getUserName()}
                className="w-32 h-32 rounded-full border-4 border-indigo-500 object-cover shadow-lg"
                onError={handleImageError}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-indigo-500 flex items-center justify-center bg-indigo-500 text-white text-5xl font-bold shadow-lg">
                {getInitial()}
              </div>
            )}

            <h2 className="text-xl font-semibold mt-4 text-center break-words">
              {getUserName()}
            </h2>
            {/* FIX: Email address has been removed as requested */}
          </div>

          {/* Logout Button */}
          <button
            onClick={() => {
              setDrawerOpen(false);
              onLogout?.();
            }}
            className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors mt-4"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        @keyframes slide-in {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default UserAside;