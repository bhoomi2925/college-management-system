// src/components/common/FileUpload.js
import React from 'react';
import { ArrowUpTrayIcon } from '@heroicons/react/24/outline';

const FileUpload = ({ fileType }) => {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-200 animate-fade-in-up">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Upload {fileType}</h2>
      <p className="text-center text-gray-500 mb-6">Help your peers by sharing useful materials.</p>
      
      <div className="mt-4 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
        <div className="space-y-1 text-center">
          <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-gray-400" />
          <div className="flex text-sm text-gray-600">
            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
              <span>Upload a file</span>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" />
            </label>
            <p className="pl-1">or drag and drop</p>
          </div>
          <p className="text-xs text-gray-500">PDF, DOCX, PPTX up to 10MB</p>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="button"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default FileUpload;