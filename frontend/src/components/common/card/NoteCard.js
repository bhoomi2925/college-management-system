// src/components/common/NoteCard.js
import React from "react";
import { DocumentArrowDownIcon } from "@heroicons/react/24/outline";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const NoteCard = ({ item, onClick }) => {
  if (!item) return null;

  // Endpoint is hardcoded to "notes"
  const endpoint = "notes";

  const handleDownload = async (e) => {
    e.stopPropagation();
    try {
      const url = `${API_URL}/${endpoint}/${item._id}`;
      const response = await axios.get(url, { responseType: "blob" });

      const fileURL = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = fileURL;
      link.setAttribute("download", item.filename || "file");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(fileURL);
    } catch (error) {
      console.error("Error downloading note:", error);
      alert("Failed to download the note.");
    }
  };

  return (
    <div
      onClick={onClick}
      className="group relative bg-white border border-gray-200 rounded-2xl p-6 cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(99,102,241,0.3)] hover:border-indigo-500 overflow-hidden"
    >
      <button
        onClick={handleDownload}
        className="absolute top-4 right-4 p-2 bg-indigo-100 text-indigo-600 rounded-full transition-all duration-300 hover:scale-110 hover:bg-indigo-200 hover:shadow-[0_0_10px_rgba(99,102,241,0.4)]"
        title="Download"
      >
        <DocumentArrowDownIcon className="h-5 w-5" />
      </button>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
          {item.name || "Untitled"}
        </h3>
        <p className="text-sm text-gray-600">
          Uploaded by: <span className="font-medium text-gray-800">{item.uploaderName || "Unknown"}</span>
        </p>
        {item.semester && (
          <p className="text-sm text-gray-600">
            Semester: <span className="font-medium">{item.semester}</span>
          </p>
        )}
        {item.university && (
          <p className="text-sm text-gray-600">
            University: <span className="font-medium">{item.university}</span>
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
    </div>
  );
};

export default NoteCard;