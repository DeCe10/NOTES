import React from 'react';
import NoteCard from './NoteCard';

const NotesList = ({ notes, currentNoteId, searchQuery, onNoteSelect, onDeleteNote, onTogglePin }) => {
    const filteredNotes = notes.filter(note => {
        if (!searchQuery) return true;

        const query = searchQuery.toLowerCase();
        return note.title.toLowerCase().includes(query) ||
            (note.content && note.content.toLowerCase().includes(query));
    });

    const pinnedNotes = filteredNotes.filter(note => note.isPinned);
    const unpinnedNotes = filteredNotes.filter(note => !note.isPinned);

    if (notes.length === 0) {
        return (
            <div className="notes-list">
                <div className="no-notes-message">
                    <p>No notes yet. Create your first note!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="notes-list">
            {pinnedNotes.length > 0 && (
                <>
                    {pinnedNotes.map(note => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            isActive={note.id === currentNoteId}
                            onSelect={onNoteSelect}
                            onDelete={onDeleteNote}
                            onTogglePin={onTogglePin}
                        />
                    ))}

                    {unpinnedNotes.length > 0 && (
                        <div className="notes-separator">
                            <span>Other Notes</span>
                        </div>
                    )}
                </>
            )}

            {unpinnedNotes.map(note => (
                <NoteCard
                    key={note.id}
                    note={note}
                    isActive={note.id === currentNoteId}
                    onSelect={onNoteSelect}
                    onDelete={onDeleteNote}
                    onTogglePin={onTogglePin}
                />
            ))}

            {filteredNotes.length === 0 && (
                <div className="no-matching-notes">
                    <p>No notes match your search</p>
                </div>
            )}
        </div>
    );
};

export default NotesList;