import React, { useState } from 'react';

const Toolbar = ({ onFormat, currentNote, onTogglePin, onEncrypt, onAIToggle, onDelete }) => {
    const [fontSize, setFontSize] = useState('3');

    const handleFormat = (command, value = null) => {
        document.execCommand(command, false, value);
        // Update note content after formatting
        const content = document.getElementById('editor').innerHTML;
        onFormat({ ...currentNote, content });
    };

    const handleFontSizeChange = (size) => {
        setFontSize(size);
        handleFormat('fontSize', size);
    };

    return (
        <div className="toolbar">
            <div className="toolbar-group">
                <button
                    onClick={() => handleFormat('bold')}
                    title="Bold"
                >
                    B
                </button>
                <button
                    onClick={() => handleFormat('italic')}
                    title="Italic"
                >
                    I
                </button>
                <button
                    onClick={() => handleFormat('underline')}
                    title="Underline"
                >
                    U
                </button>
            </div>

            <div className="toolbar-group">
                <button
                    onClick={() => handleFormat('justifyLeft')}
                    title="Align Left"
                >
                    ⫷
                </button>
                <button
                    onClick={() => handleFormat('justifyCenter')}
                    title="Align Center"
                >
                    ⫸
                </button>
                <button
                    onClick={() => handleFormat('justifyRight')}
                    title="Align Right"
                >
                    ⫹
                </button>
            </div>

            <div className="toolbar-group">
                <select
                    value={fontSize}
                    onChange={(e) => handleFontSizeChange(e.target.value)}
                >
                    <option value="1">Small</option>
                    <option value="3">Normal</option>
                    <option value="5">Large</option>
                    <option value="7">X-Large</option>
                </select>
            </div>

            <div className="toolbar-group">
                <button
                    onClick={onTogglePin}
                    title={currentNote?.isPinned ? "Unpin Note" : "Pin Note"}
                >
                    {currentNote?.isPinned ? '📌' : '📍'}
                </button>
                <button
                    onClick={onEncrypt}
                    title={currentNote?.isEncrypted ? "Decrypt Note" : "Encrypt Note"}
                >
                    {currentNote?.isEncrypted ? '🔓' : '🔒'}
                </button>
                <button
                    onClick={onAIToggle}
                    title="AI Features"
                >
                    AI
                </button>
                <button
                    onClick={onDelete}
                    title="Delete Note"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default Toolbar;