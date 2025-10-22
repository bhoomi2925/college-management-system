import React from 'react';
import { FolderIcon } from '@heroicons/react/24/solid';

const SemesterGridView = ({ semesters, onSelectSemester }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
      {semesters.map((sem) => (
        <button
          key={sem}
          onClick={() => onSelectSemester(sem)}
          // --- Redesigned Card Classes ---
          className="group relative flex flex-col items-center justify-center p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700/50 hover:shadow-2xl hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 ease-in-out transform hover:-translate-y-2"
        >
          <FolderIcon className="h-16 w-16 text-yellow-500 group-hover:text-yellow-400 transition-colors duration-300" />
          <span className="mt-4 font-semibold text-lg text-blue-700 dark:text-blue-200">
            Semester {sem}
          </span>
        </button>
      ))}
    </div>
  );
};

export default SemesterGridView;