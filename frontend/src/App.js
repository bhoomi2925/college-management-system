import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios"; // Import axios to fetch initial data

// Pages
import Dashboard from "./pages/Dashboard";
import NotesView from "./components/notes/NotesView";
import NotesUpload from "./components/notes/NotesUpload";
import PyqView from "./components/pyq/PyqView";
import PyqUpload from "./components/pyq/PyqUpload";
//import ChatRoom from "./components/chat/ChatRoom";
import AuthPage from "./pages/AuthPage";

// Layout
import Layout from "./components/ui/Layout";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("isLoggedIn")
  );
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // FIX 1: Add state to manage notes and PYQs lists
  const [notes, setNotes] = useState([]);
  const [pyqs, setPyqs] = useState([]);

  // Fetch initial data when the component mounts and user is logged in
  useEffect(() => {
    if (isAuthenticated) {
      axios.get("http://localhost:5000/api/notes")
        .then(res => setNotes(res.data))
        .catch(err => console.error("Failed to fetch notes:", err));
      
      axios.get("http://localhost:5000/api/pyqs")
        .then(res => setPyqs(res.data))
        .catch(err => console.error("Failed to fetch PYQs:", err));
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const handleLoginSuccess = (user) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", JSON.stringify(user));
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  // FIX 2: Create a function to handle successful note uploads
  const handleNoteUploadSuccess = (newNote) => {
    // Add the newly uploaded note to the top of the list
    setNotes([newNote, ...notes]);
  };

  // FIX 3: Create a function to handle successful PYQ uploads
  const handlePyqUploadSuccess = (newPyq) => {
    setPyqs([newPyq, ...pyqs]);
  };

  return (
    <Router>
      {isAuthenticated ? (
        <Layout currentUser={currentUser} onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {/* Pass the notes state to the view component */}
            <Route path="/notes" element={<NotesView notes={notes} currentUser={currentUser} />} />
            <Route
              path="/notes/upload"
              // FIX 4: Pass the handler function as the onUploadSuccess prop
              element={<NotesUpload currentUser={currentUser} onUploadSuccess={handleNoteUploadSuccess} />}
            />
            {/* Pass the pyqs state to the view component */}
            <Route path="/pyq" element={<PyqView pyqs={pyqs} currentUser={currentUser} />} />
            <Route
              path="/pyq/upload"
              // FIX 5: Pass the handler for PYQs as well
              element={<PyqUpload currentUser={currentUser} onUploadSuccess={handlePyqUploadSuccess} />}
            />
          {/* <Route path="/chat" element={<ChatRoom />} /> */}
          </Routes>
        </Layout>
      ) : (
        <AuthPage onLoginSuccess={handleLoginSuccess} />
      )}
    </Router>
  );
}

export default App;