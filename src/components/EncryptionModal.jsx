import React, { useState } from 'react';
import { encryptNote, decryptNote } from '../utils/encryption';

const EncryptionModal = ({ note, mode = 'encrypt', onEncrypt, onDecrypt, onClose }) => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (mode === 'encrypt') {
            if (!password) {
                setError('Please enter a password');
                return;
            }

            if (password !== confirmPassword) {
                setError('Passwords do not match');
                return;
            }

            // Encrypt the note
            const encryptedNote = encryptNote(note, password);
            onEncrypt(encryptedNote);

        } else {
            // decrypt mode
            if (!password) {
                setError('Please enter the password');
                return;
            }

            try {
                // Decrypt the note
                const decryptedNote = decryptNote(note, password);
                onDecrypt(decryptedNote);
            } catch (error) {
                setError('Incorrect password. Please try again.');
            }
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>{mode === 'encrypt' ? 'Encrypt Note' : 'Decrypt Note'}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="password">
                            {mode === 'encrypt' ? 'Enter password:' : 'Enter password to decrypt:'}
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            autoFocus
                        />
                    </div>

                    {mode === 'encrypt' && (
                        <div className="input-group">
                            <label htmlFor="confirmPassword">Confirm password:</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm password"
                            />
                        </div>
                    )}

                    {error && <div className="error-message">{error}</div>}

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn-secondary">
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            {mode === 'encrypt' ? 'Encrypt' : 'Decrypt'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EncryptionModal;