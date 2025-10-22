import React from 'react';
import PyqCard from '../common/card/PyqCard';
import { DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline';

const PyqGridView = ({ pyqs, onPyqClick }) => {
  const displayPyqs = pyqs.filter(p => !p._id.startsWith('placeholder_'));

  if (displayPyqs.length === 0) {
    return (
      <div className="text-center py-20">
        <DocumentMagnifyingGlassIcon className="mx-auto h-20 w-20 text-gray-400" />
        <h3 className="mt-4 text-2xl font-semibold text-gray-800 dark:text-gray-100">No PYQs Yet</h3>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Be the first to upload a paper for this subject!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayPyqs.map(pyq => (
        <PyqCard key={pyq._id} item={pyq} onClick={() => onPyqClick(pyq)} />
      ))}
    </div>
  );
};

export default PyqGridView;