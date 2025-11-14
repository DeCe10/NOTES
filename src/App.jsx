import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Auth from './components/Auth';
import { loadNotesFromStorage, saveNotesToStorage } from './utils/storage';
import './styles/main.css';
import './styles/editor.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNoteId, setCurrentNoteId] = useState(null);
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem('shareable-notes-theme');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user).loggedIn : false;
  });

  useEffect(() => {
    const savedNotes = loadNotesFromStorage();
    setNotes(savedNotes);
    if (savedNotes.length > 0) {
      setCurrentNoteId(savedNotes[0].id);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('shareable-notes-theme', JSON.stringify(isDarkTheme));
    document.body.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
  }, [isDarkTheme]);

  const updateNotes = (newNotes) => {
    setNotes(newNotes);
    saveNotesToStorage(newNotes);
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      {/* Animated Background Elements */}
      <div className="background-elements">
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
      </div>

      <Home
        notes={notes}
        setNotes={updateNotes}
        currentNoteId={currentNoteId}
        setCurrentNoteId={setCurrentNoteId}
        isDarkTheme={isDarkTheme}
        toggleTheme={toggleTheme}
        onLogout={handleLogout}
      />
    </div>
  );
}

export default App;