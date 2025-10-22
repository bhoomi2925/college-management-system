// src/components/common/Alert.js
import React from "react";

export default function Alert({ message, type = "info", onClose }) {
  const colors = {
    success: "bg-green-500 text-white",
    error: "bg-red-500 text-white",
    info: "bg-blue-500 text-white",
    warning: "bg-yellow-500 text-black",
  };

  return (
    <div
      className={`fixed top-5 right-5 px-4 py-2 rounded-md shadow-lg z-50 ${colors[type]}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span>{message}</span>
        <button
          onClick={onClose}
          className="font-bold text-lg leading-none hover:scale-110 transition"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
