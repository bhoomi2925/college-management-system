import React from 'react';
import { XMarkIcon, DocumentArrowDownIcon } from '@heroicons/react/24/solid';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const DetailRow = ({ label, value }) => (
  <div className="py-2">
    <dt className="text-sm font-medium text-gray-500">{label}</dt>
    <dd className="mt-1 text-md text-gray-900">{value || 'N/A'}</dd>
  </div>
);

const PyqModal = ({ item, onClose }) => {
  if (!item) return null;
  const title = item.name;

  const handleDownload = async () => {
    try {
      const url = `${API_URL}/pyqs/${item._id}`;
      console.log("Requesting URL:", url); // For debugging

      const response = await axios.get(url, { responseType: 'blob' });
      const fileURL = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = fileURL;
      link.setAttribute('download', item.filename || title);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(fileURL);
    } catch (error) {
      console.error("Error downloading file:", error.response || error.message);
      alert("Failed to download the file. Check the console for details.");
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in-up"
      style={{ animationDuration: '0.3s' }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all"
      >
        <div className="p-6">
          <div className="flex items-start justify-between pb-4 border-b">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500 mt-1">
                Uploaded by: {item.uploaderName}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
            <DetailRow label="Subject" value={item.subject} />
            <DetailRow label="Course" value={item.course} />
            {item.year && <DetailRow label="Year" value={item.year} />}
            {item.semester && <DetailRow label="Semester" value={item.semester} />}
            <DetailRow label="University" value={item.university} />
          </dl>

          {item.description && (
            <p className="mt-4 text-gray-700">{item.description}</p>
          )}
        </div>

        <div className="bg-gray-50 px-6 py-4 rounded-b-xl flex items-center gap-4">
          <button
            onClick={handleDownload}
            className="w-full inline-flex justify-center items-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition-transform transform hover:scale-105"
          >
            <DocumentArrowDownIcon className="h-5 w-5" />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default PyqModal;