import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

// Import the components
import NotesHeader from './NotesHeader';
import SemesterGridView from '../common/SemesterGridView';
import SubjectGridView from '../common/SubjectGridView';
import NotesGridView from './NotesGridView';

// Import shared components
import LoadingSpinner from '../common/LoadingSpinner';
import NoteModal from '../common/Model/NoteModel';

const API_URL = 'http://localhost:5000/api';

const NotesView = ({ currentUser }) => {
  // State for all notes and all created note subjects
  const [allNotes, setAllNotes] = useState([]);
  const [noteSubjects, setNoteSubjects] = useState([]);
  
  // UI State
  const [isLoading, setIsLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState(null);
  const [view, setView] = useState('semesters');
  const [selectedSemester, setSelectedSemester] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  // Fetch both notes and the list of all created subjects
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const notesPromise = axios.get(`${API_URL}/notes`);
        const subjectsPromise = axios.get(`${API_URL}/note-subjects`);
        
        const [notesRes, subjectsRes] = await Promise.all([notesPromise, subjectsPromise]);

        setAllNotes(notesRes.data);
        setNoteSubjects(subjectsRes.data);
      } catch (error) {
        console.error("Failed to fetch notes data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Group notes into folders, ensuring empty folders are included
  const groupedNotes = useMemo(() => {
    const semesters = { 1: {}, 2: {}, 3: {}, 4: {}, 5: {}, 6: {}, 7: {}, 8: {} };

    // First, create a folder for EVERY subject from the database
    noteSubjects.forEach(subject => {
      if (!semesters[subject.semester]) semesters[subject.semester] = {};
      semesters[subject.semester][subject.name] = []; // Initialize as an empty array
    });

    // Second, populate these folders with the notes
    allNotes.forEach(note => {
      const { semester, subject } = note;
      if (semesters[semester] && semesters[semester][subject]) {
        semesters[semester][subject].push(note);
      }
    });

    return semesters;
  }, [allNotes, noteSubjects]);

  // Handle creating a new subject
  const handleCreateSubject = async (subjectName) => {
    if (!subjectName.trim()) return false;
    try {
      const res = await axios.post(`${API_URL}/note-subjects/create`, {
        semester: selectedSemester,
        subjectName: subjectName.trim(),
      });
      // Add the new subject to local state for an instant UI update
      setNoteSubjects(prev => [...prev, res.data.subject]);
      return true;
    } catch (error) {
      if (error.response?.status === 409) {
        alert("This Note subject already exists in this semester.");
      } else {
        console.error("Failed to create Note subject:", error);
        alert("Error: Could not create the subject.");
      }
      return false;
    }
  };

  const handleSelectSemester = (semester) => {
    setSelectedSemester(semester);
    setView('subjects');
  };

  const handleSelectSubject = (subject) => {
    setSelectedSubject(subject);
    setView('notes');
  };

  const handleBack = () => {
    if (view === 'notes') {
      setSelectedSubject(null);
      setView('subjects');
    } else if (view === 'subjects') {
      setSelectedSemester(null);
      setView('semesters');
    }
  };

  // Render the correct view based on the current state
  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;

    switch (view) {
      case 'subjects':
        return (
          <SubjectGridView
            subjects={Object.keys(groupedNotes[selectedSemester] || {})}
            onSelectSubject={handleSelectSubject}
            onCreateSubject={handleCreateSubject}
          />
        );
      case 'notes':
        return (
          <NotesGridView
            notes={groupedNotes[selectedSemester]?.[selectedSubject] || []}
            onNoteClick={(note) => setSelectedNote(note)}
          />
        );
      case 'semesters':
      default:
        return (
          <SemesterGridView
            semesters={Object.keys(groupedNotes)}
            onSelectSemester={handleSelectSemester}
          />
        );
    }
  };

  return (
    <div className="p-4 md:p-6">
      <NotesHeader
        view={view}
        semester={selectedSemester}
        subject={selectedSubject}
        onBack={handleBack}
      />
      <div className="mt-8">
        {renderContent()}
      </div>
      {selectedNote && (
        <NoteModal
          item={selectedNote}
          onClose={() => setSelectedNote(null)}
          currentUser={currentUser}
        />
      )}
    </div>
  );
};

export default NotesView;