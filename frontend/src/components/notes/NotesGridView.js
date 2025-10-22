import React from 'react';
import NoteCard from '../common/card/NoteCard';
import { DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline';

const NotesGridView = ({ notes, onNoteClick }) => {
  // Filter out any placeholders used to create empty subject folders
  const displayNotes = notes.filter(n => !n._id.startsWith('placeholder_'));

  if (displayNotes.length === 0) {
    return (
      <div className="text-center py-20">
        <DocumentMagnifyingGlassIcon className="mx-auto h-20 w-20 text-gray-400" />
        <h3 className="mt-4 text-2xl font-semibold text-gray-800 dark:text-gray-100">No Notes Yet</h3>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Be the first to upload a note to this subject!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayNotes.map(note => (
        <NoteCard key={note._id} item={note} onClick={() => onNoteClick(note)} />
      ))}
    </div>
  );
};

export default NotesGridView;