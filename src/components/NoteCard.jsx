import React from 'react';

const NoteCard = ({ note, isActive, onSelect, onDelete, onTogglePin }) => {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) return 'Today';
        if (diffDays === 2) return 'Yesterday';
        if (diffDays < 7) return `${diffDays - 1} days ago`;

        return date.toLocaleDateString();
    };

    const stripHtml = (html) => {
        if (!html) return '';
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    };

    const getPreview = () => {
        if (note.isEncrypted) {
            return '🔒 Encrypted content';
        }

        const content = stripHtml(note.content);
        if (!content) return 'Empty note';

        return content.substring(0, 100) + (content.length > 100 ? '...' : '');
    };

    const handleContextMenu = (e) => {
        e.preventDefault();
        // Could implement context menu for additional actions
    };

    return (
        <div
            className={`note-item ${isActive ? 'active' : ''}`}
            onClick={() => onSelect(note.id)}
            onContextMenu={handleContextMenu}
        >
            <div className="note-title">
                {note.title || 'Untitled Note'}
                {note.isPinned && <span className="pin-icon"> 📌</span>}
                {note.isEncrypted && <span className="lock-icon"> 🔒</span>}
            </div>

            <div className="note-preview">
                {getPreview()}
            </div>

            <div className="note-meta">
                <span>{formatDate(note.updatedAt)}</span>
                <span>
                    {note.isEncrypted ? 'Encrypted' : `${Math.ceil((stripHtml(note.content).length || 0) / 200)} min read`}
                </span>
            </div>

            <div className="note-actions">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(note.id);
                    }}
                    className="action-btn"
                    title={note.isPinned ? "Unpin" : "Pin"}
                >
                    {note.isPinned ? '📌' : '📍'}
                </button>

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(note.id);
                    }}
                    className="action-btn delete"
                    title="Delete"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default NoteCard;