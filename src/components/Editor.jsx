import React, { useState, useRef, useEffect } from 'react';

const Editor = ({ note, onUpdate, onEncryptedNoteOpen }) => {
    const [title, setTitle] = useState('');
    const editorRef = useRef(null);
    const isUserTypingRef = useRef(false);

    useEffect(() => {
        if (note) {
            setTitle(note.title);

            if (note.isEncrypted) {
                // Show encrypted placeholder
                if (editorRef.current) {
                    editorRef.current.innerHTML = '<div style="text-align: center; padding: 40px; color: #666;">🔒 Encrypted Note - Click the lock icon to decrypt</div>';
                }
            } else {
                // Only update content if user is not currently typing
                if (editorRef.current && !isUserTypingRef.current) {
                    editorRef.current.innerHTML = note.content || '';
                }
            }
        }
    }, [note]);

    const handleTitleChange = (e) => {
        const newTitle = e.target.value;
        setTitle(newTitle);
        onUpdate({ ...note, title: newTitle, updatedAt: new Date().toISOString() });
    };

    const handleContentChange = () => {
        if (note.isEncrypted) {
            onEncryptedNoteOpen();
            return;
        }

        const content = editorRef.current.innerHTML;
        onUpdate({ ...note, content, updatedAt: new Date().toISOString() });
    };

    const handleEditorClick = () => {
        if (note.isEncrypted) {
            onEncryptedNoteOpen();
        }
    };

    const handleKeyDown = (e) => {
        // Mark that user is typing
        isUserTypingRef.current = true;
    };

    const handleKeyUp = () => {
        // Reset typing flag after a short delay
        setTimeout(() => {
            isUserTypingRef.current = false;
        }, 100);
    };

    const handleBlur = () => {
        // Reset typing flag when editor loses focus
        isUserTypingRef.current = false;
    };

    if (!note) {
        return (
            <div className="editor-container">
                <div className="no-note-selected">
                    <h2>Select a note to start editing</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="editor-container">
            <input
                type="text"
                className="note-title-input"
                value={title}
                onChange={handleTitleChange}
                placeholder="Note Title"
                disabled={note.isEncrypted}
            />

            <div
                ref={editorRef}
                className={`editor ${note.isEncrypted ? 'encrypted' : ''}`}
                contentEditable={!note.isEncrypted}
                onInput={handleContentChange}
                onClick={handleEditorClick}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUp}
                onBlur={handleBlur}
                suppressContentEditableWarning={true}
            />
        </div>
    );
};

export default Editor;