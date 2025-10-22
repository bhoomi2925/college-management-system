import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowUpTrayIcon } from '@heroicons/react/24/outline';

export default function NotesUpload() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  
  // Get semester and subject from the navigation state, provide fallbacks
  const { semester = '', subject = '' } = location.state || {};

  const inputStyle = "w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow dark:bg-gray-700 dark:border-gray-600 font-bold dark:text-white";
  const readOnlyInputStyle = "w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-200 cursor-not-allowed dark:bg-gray-600 dark:border-gray-500 dark:text-gray-300";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const formData = new FormData(e.target);

    try {
      await axios.post(
        "http://localhost:5000/api/notes/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setMessage("Note uploaded successfully! Redirecting...");
      
      // Navigate back to the notes view after a short delay
      setTimeout(() => {
        navigate(-1); // Go back one page in history
      }, 1500);

    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || "Error uploading note. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
      <div className="text-center mb-8">
        <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-indigo-500" />
        <h2 className="mt-4 text-2xl font-bold text-gray-800 dark:text-gray-100">Upload a Note</h2>
        <p className="text-gray-500 dark:text-gray-400">Share your knowledge with the community.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Note Name</label>
            <input type="text" name="name" required className={inputStyle} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Uploader Name</label>
            <input type="text" name="uploaderName" required className={inputStyle} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Course</label>
            <input type="text" name="course" required className={inputStyle} />
          </div>

          {/* Pre-filled and read-only fields */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Semester</label>
            <input type="number" name="semester" defaultValue={semester} required readOnly className={readOnlyInputStyle} />
          </div>
          
        </div>
        {/* Pre-filled and read-only fields */}
        <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Subject</label>
            <input type="text" name="subject" defaultValue={subject} required readOnly className={readOnlyInputStyle} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">University</label>
          <input type="text" name="university" required className={inputStyle} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Upload File</label>
          <input type="file" name="file" required className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer dark:file:bg-indigo-900/50 dark:file:text-indigo-300 dark:hover:file:bg-indigo-900" />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105 disabled:bg-indigo-400 disabled:cursor-not-allowed"
        >
          {loading ? "Uploading..." : "Upload Note"}
        </button>
      </form>
      {message && <p className="mt-4 text-center text-sm font-medium text-gray-600 dark:text-gray-300">{message}</p>}
    </div>
  );
}