import React, { useState } from 'react';
import { FolderIcon, PlusCircleIcon } from '@heroicons/react/24/solid';

const CreateSubjectForm = ({ onCreate, onCancel }) => {
  const [subjectName, setSubjectName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const success = await onCreate(subjectName);
    if (success) {
      setSubjectName('');
      onCancel();
    }
    setIsSubmitting(false);
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600 col-span-2 sm:col-span-1">
      <form onSubmit={handleSubmit}>
        {/* --- 🎨 HEADING COLOR CHANGED HERE --- */}
        <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">Create New Subject</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Enter the name for the new subject folder.</p>
        <input
          type="text"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          placeholder="e.g., Quantum Physics"
          className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500"
          required
        />
        <div className="flex justify-end gap-3 mt-4">
          <button type="button" onClick={onCancel} className="py-2 px-4 text-sm font-medium text-gray-600 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="py-2 px-4 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-indigo-400">
            {isSubmitting ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

const SubjectGridView = ({ subjects, onSelectSubject, onCreateSubject }) => {
  // The rest of this component remains the same
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
      {/* Subject Folders */}
      {subjects.map((sub) => (
        <button
          key={sub}
          onClick={() => onSelectSubject(sub)}
          className="group relative flex flex-col items-center justify-center p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700/50 hover:shadow-2xl hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 ease-in-out transform hover:-translate-y-2"
        >
          <FolderIcon className="h-16 w-16 text-sky-500 group-hover:text-sky-400 transition-colors duration-300" />
          <p className="mt-4 font-semibold text-center text-gray-700 dark:text-gray-200">{sub}</p>
        </button>
      ))}

      {/* Add New Subject Card */}
      {!showCreateForm ? (
        <button
          onClick={() => setShowCreateForm(true)}
          className="group flex flex-col items-center justify-center p-6 bg-gray-50/50 dark:bg-gray-800/50 rounded-xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 ease-in-out transform hover:-translate-y-2"
        >
          <PlusCircleIcon className="h-16 w-16 text-gray-400 group-hover:text-indigo-500 transition-colors duration-300" />
          <span className="mt-4 font-semibold text-gray-500 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
            New Subject
          </span>
        </button>
      ) : (
        <CreateSubjectForm onCreate={onCreateSubject} onCancel={() => setShowCreateForm(false)} />
      )}
    </div>
  );
};

export default SubjectGridView;