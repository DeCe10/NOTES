// Glossary and text processing utilities

export const stripHtml = (html) => {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
};

export const extractKeyTerms = (text) => {
    if (!text) return [];

    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/);

    const potentialTerms = words.filter(word =>
        word.length > 5 &&
        (/^[A-Z]/.test(word) ||
            ['development', 'application', 'feature', 'implementation', 'system', 'technology']
                .includes(word.toLowerCase()))
    );

    return [...new Set(potentialTerms)].slice(0, 5);
};

export const getTermDefinition = async (term) => {
    // Simulate API call to get definition
    await new Promise(resolve => setTimeout(resolve, 300));

    const definitions = {
        'development': 'The process of creating and maintaining software applications',
        'application': 'A program or group of programs designed for end users',
        'feature': 'A distinct functionality or characteristic of a software application',
        'implementation': 'The process of putting a decision or plan into effect',
        'system': 'A set of connected things or parts forming a complex whole',
        'technology': 'The application of scientific knowledge for practical purposes'
    };

    return definitions[term.toLowerCase()] || `Definition for "${term}"`;
};