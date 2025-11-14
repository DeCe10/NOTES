import React, { useState } from 'react';
import Toolbar from '../components/Toolbar';
import Editor from '../components/Editor';
import NotesList from '../components/NotesList';
import AIHelper from '../components/AIHelper';
import EncryptionModal from '../components/EncryptionModal';

const Home = ({ notes, setNotes, currentNoteId, setCurrentNoteId, isDarkTheme, toggleTheme, onLogout }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showAIPanel, setShowAIPanel] = useState(false);
    const [showEncryptModal, setShowEncryptModal] = useState(false);
    const [showDecryptModal, setShowDecryptModal] = useState(false);

    const currentNote = notes.find(note => note.id === currentNoteId) || notes[0];

    const createNewNote = () => {
        const newNote = {
            id: Date.now().toString(),
            title: 'Untitled Note',
            content: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isPinned: false,
            isEncrypted: false,
            tags: []
        };

        const newNotes = [newNote, ...notes];
        setNotes(newNotes);
        setCurrentNoteId(newNote.id);
    };

    const updateNote = (updatedNote) => {
        const newNotes = notes.map(note =>
            note.id === updatedNote.id ? updatedNote : note
        );
        setNotes(newNotes);
    };

    const deleteNote = (noteId) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            const newNotes = notes.filter(note => note.id !== noteId);
            setNotes(newNotes);

            if (noteId === currentNoteId) {
                setCurrentNoteId(newNotes.length > 0 ? newNotes[0].id : null);
            }
        }
    };

    const togglePinNote = (noteId) => {
        const newNotes = notes.map(note =>
            note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
        );
        setNotes(newNotes);
    };

    const handleEncryptClick = () => {
        if (!currentNote) return;

        if (currentNote.isEncrypted) {
            setShowDecryptModal(true);
        } else {
            setShowEncryptModal(true);
        }
    };

    const handleEncrypt = (encryptedNote) => {
        updateNote(encryptedNote);
        setShowEncryptModal(false);
    };

    const handleDecrypt = (decryptedNote) => {
        updateNote(decryptedNote);
        setShowDecryptModal(false);
    };

    return (
        <div className="home">
            <button className="theme-toggle" onClick={toggleTheme}>
                {isDarkTheme ? '☀️' : '🌙'}
            </button>
            {/* Logout Button */}
            <button
                className="logout-btn"
                onClick={onLogout}
                title="Sign out"
            >
                🚪
            </button>
            <div className="sidebar">
                <div className="sidebar-header">
                    <h1>SnapNote</h1>
                    <input
                        type="text"
                        className="search-box"
                        placeholder="Search notes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <NotesList
                    notes={notes}
                    currentNoteId={currentNoteId}
                    searchQuery={searchQuery}
                    onNoteSelect={setCurrentNoteId}
                    onDeleteNote={deleteNote}
                    onTogglePin={togglePinNote}
                />

                <button className="new-note-btn" onClick={createNewNote}>
                    + New Note
                </button>
            </div>

            <div className="main-content">
                {currentNote ? (
                    <>
                        <Toolbar
                            onFormat={updateNote}
                            currentNote={currentNote}
                            onTogglePin={() => togglePinNote(currentNote.id)}
                            onEncrypt={handleEncryptClick}
                            onAIToggle={() => setShowAIPanel(!showAIPanel)}
                            onDelete={() => deleteNote(currentNote.id)}
                        />

                        <Editor
                            note={currentNote}
                            onUpdate={updateNote}
                            onEncryptedNoteOpen={() => setShowDecryptModal(true)}
                        />

                        {showAIPanel && (
                            <AIHelper note={currentNote} />
                        )}
                    </>
                ) : (
                    <div className="no-notes">
                        <h2>No Notes Yet</h2>
                        <p>Create your first note to get started!</p>
                        <button onClick={createNewNote}>Create Note</button>
                    </div>
                )}
            </div>

            {showEncryptModal && (
                <EncryptionModal
                    note={currentNote}
                    onEncrypt={handleEncrypt}
                    onClose={() => setShowEncryptModal(false)}
                />
            )}

            {showDecryptModal && (
                <EncryptionModal
                    note={currentNote}
                    mode="decrypt"
                    onDecrypt={handleDecrypt}
                    onClose={() => setShowDecryptModal(false)}
                />
            )}
        </div>
    );
};

export default Home;