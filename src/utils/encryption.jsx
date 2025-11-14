// Simple encryption utilities (for demo purposes)
// In a real application, use proper encryption libraries like crypto-js

export const encryptNote = (note, password) => {
    if (!note || !password) return note;

    // Simple base64 encoding for demo (not secure for production)
    try {
        const encryptedContent = btoa(unescape(encodeURIComponent(note.content || '')));

        return {
            ...note,
            content: encryptedContent,
            isEncrypted: true,
            encryptedAt: new Date().toISOString()
        };
    } catch (error) {
        console.error('Encryption error:', error);
        return note;
    }
};

export const decryptNote = (note, password) => {
    if (!note || !note.isEncrypted) return note;

    if (!password) {
        throw new Error('Password required for decryption');
    }

    try {
        // Simple base64 decoding for demo
        const decryptedContent = decodeURIComponent(escape(atob(note.content || '')));

        return {
            ...note,
            content: decryptedContent,
            isEncrypted: false,
            encryptedAt: null
        };
    } catch (error) {
        console.error('Decryption error:', error);
        throw new Error('Failed to decrypt note. Incorrect password or corrupted data.');
    }
};

export const isNoteEncrypted = (note) => {
    return note && note.isEncrypted === true;
};