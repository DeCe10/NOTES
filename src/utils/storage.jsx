// Local storage utilities
export const loadNotesFromStorage = () => {
    try {
        const savedNotes = localStorage.getItem('shareable-notes');
        return savedNotes ? JSON.parse(savedNotes) : [];
    } catch (error) {
        console.error('Error loading notes from storage:', error);
        return [];
    }
};

export const saveNotesToStorage = (notes) => {
    try {
        localStorage.setItem('shareable-notes', JSON.stringify(notes));
    } catch (error) {
        console.error('Error saving notes to storage:', error);
    }
};

export const clearStorage = () => {
    try {
        localStorage.removeItem('shareable-notes');
    } catch (error) {
        console.error('Error clearing storage:', error);
    }
};