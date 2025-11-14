// Configuration constants
export const APP_CONFIG = {
    APP_NAME: 'Shareable Notes',
    VERSION: '1.0.0',
    MAX_NOTE_LENGTH: 10000,
    SUPPORTED_LANGUAGES: ['en', 'es', 'fr', 'de', 'it'],
    AI_PROVIDER: 'simulated', // 'openai', 'groq', 'huggingface'
    ENCRYPTION_ALGORITHM: 'AES-GCM' // For future implementation
};

// AI API configuration (replace with actual keys in production)
export const AI_CONFIG = {
    OPENAI_API_KEY: process.env.REACT_APP_OPENAI_API_KEY,
    GROQ_API_KEY: process.env.REACT_APP_GROQ_API_KEY,
    HUGGINGFACE_API_KEY: process.env.REACT_APP_HUGGINGFACE_API_KEY
};