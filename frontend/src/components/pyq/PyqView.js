import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

// Import reusable folder components
import SemesterGridView from '../common/SemesterGridView';
import SubjectGridView from '../common/SubjectGridView';

// Import the PYQ-specific components
import PyqHeader from '../pyq/PyqHeader';
import PyqGridView from '../pyq/PyqGridView';

// Import shared components
import LoadingSpinner from '../common/LoadingSpinner';
import PyqModal from '../common/Model/PyqModel';

const API_URL = 'http://localhost:5000/api';

const PyqView = ({ currentUser }) => {
  // State for all PYQs and all created PYQ subjects
  const [allPyqs, setAllPyqs] = useState([]);
  const [pyqSubjects, setPyqSubjects] = useState([]);
  
  // UI State
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPyq, setSelectedPyq] = useState(null);
  const [view, setView] = useState('semesters');
  const [selectedSemester, setSelectedSemester] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  // Fetch both PYQs and the list of all created subjects
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const pyqsPromise = axios.get(`${API_URL}/pyqs`);
        const subjectsPromise = axios.get(`${API_URL}/pyq-subjects`);

        const [pyqsRes, subjectsRes] = await Promise.all([pyqsPromise, subjectsPromise]);
        
        setAllPyqs(pyqsRes.data);
        setPyqSubjects(subjectsRes.data);
      } catch (error) {
        console.error("Failed to fetch PYQ data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Group PYQs into folders, ensuring empty folders are included
  const groupedPyqs = useMemo(() => {
    const semesters = { 1: {}, 2: {}, 3: {}, 4: {}, 5: {}, 6: {}, 7: {}, 8: {} };

    // First, create a folder for EVERY subject from the database
    pyqSubjects.forEach(subject => {
      if (!semesters[subject.semester]) semesters[subject.semester] = {};
      semesters[subject.semester][subject.name] = []; // Initialize as an empty array
    });

    // Second, populate these folders with the PYQs
    allPyqs.forEach(pyq => {
      const { semester, subject } = pyq;
      if (semesters[semester] && semesters[semester][subject]) {
        semesters[semester][subject].push(pyq);
      }
    });

    return semesters;
  }, [allPyqs, pyqSubjects]);

  // Handle creating a new subject
  const handleCreateSubject = async (subjectName) => {
    if (!subjectName.trim()) return false;
    try {
      const res = await axios.post(`${API_URL}/pyq-subjects/create`, {
        semester: selectedSemester,
        subjectName: subjectName.trim(),
      });
      // Add the new subject to local state for an instant UI update
      setPyqSubjects(prev => [...prev, res.data.subject]);
      return true;
    } catch (error) {
      if (error.response?.status === 409) {
        alert("This PYQ subject already exists in this semester.");
      } else {
        console.error("Failed to create PYQ subject:", error);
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
    setView('pyqs');
  };

  const handleBack = () => {
    if (view === 'pyqs') {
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
            subjects={Object.keys(groupedPyqs[selectedSemester] || {})}
            onSelectSubject={handleSelectSubject}
            onCreateSubject={handleCreateSubject}
          />
        );
      case 'pyqs':
        return (
          <PyqGridView
            pyqs={groupedPyqs[selectedSemester]?.[selectedSubject] || []}
            onPyqClick={(pyq) => setSelectedPyq(pyq)}
          />
        );
      case 'semesters':
      default:
        return (
          <SemesterGridView
            semesters={Object.keys(groupedPyqs)}
            onSelectSemester={handleSelectSemester}
          />
        );
    }
  };

  return (
    <div className="p-4 md:p-6">
      <PyqHeader
        view={view}
        semester={selectedSemester}
        subject={selectedSubject}
        onBack={handleBack}
      />
      <div className="mt-8">
        {renderContent()}
      </div>
      {selectedPyq && (
        <PyqModal
          item={selectedPyq}
          onClose={() => setSelectedPyq(null)}
          currentUser={currentUser}
        />
      )}
    </div>
  );
};

export default PyqView;