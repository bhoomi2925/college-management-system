import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, PlusIcon } from '@heroicons/react/24/solid';

const NotesHeader = ({ view, semester, subject, onBack }) => {
  const navigate = useNavigate();

  const getTitle = () => {
    if (view === 'notes') return `Subject: ${subject}`;
    if (view === 'subjects') return `Semester ${semester}`;
    return 'All Semesters';
  };

  return (
    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-4">
        {view !== 'semesters' && (
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeftIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </button>
        )}
        {/* --- 🎨 HEADING COLOR CHANGED HERE --- */}
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
          {getTitle()}
        </h1>
      </div>
      {view === 'notes' && (
        <button
          onClick={() => navigate('/notes/upload', { state: { semester, subject } })}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition-transform transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Upload Note</span>
        </button>
      )}
    </div>
  );
};

export default NotesHeader;