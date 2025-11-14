import React, { useState, useEffect } from 'react';
import { generateSummary, generateTags, highlightTerms, checkGrammar, analyzeTextComplexity } from '../utils/ai';
import { stripHtml } from '../utils/glossary';

const AIHelper = ({ note }) => {
    const [summary, setSummary] = useState('');
    const [tags, setTags] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [complexity, setComplexity] = useState('');

    useEffect(() => {
        if (note && !note.isEncrypted) {
            generateAIFeatures();

            // Analyze text complexity
            const textContent = stripHtml(note.content).trim();
            if (textContent) {
                setComplexity(analyzeTextComplexity(textContent));
            }
        }
    }, [note]);

    const generateAIFeatures = async () => {
        if (note.isEncrypted) return;

        setIsLoading(true);

        try {
            const textContent = stripHtml(note.content).trim();

            // Generate summary and tags in parallel
            const [aiSummary, aiTags] = await Promise.all([
                generateSummary(textContent),
                generateTags(textContent)
            ]);

            setSummary(aiSummary);
            setTags(aiTags);

            // Apply highlights and grammar check
            highlightTerms(textContent);
            checkGrammar(textContent);

        } catch (error) {
            console.error('Error generating AI features:', error);
            setSummary('Failed to generate summary. Please try again.');
            setTags([]);
        } finally {
            setIsLoading(false);
        }
    };

    if (note.isEncrypted) {
        return (
            <div className="ai-panel">
                <div className="ai-section">
                    <h3>AI Features</h3>
                    <p>AI features are not available for encrypted notes.</p>
                </div>
            </div>
        );
    }

    const textContent = stripHtml(note.content).trim();
    const wordCount = textContent ? textContent.split(/\s+/).length : 0;

    return (
        <div className="ai-panel">
            <div className="ai-section">
                <h3>📊 Text Analysis</h3>
                <div className="text-stats">
                    <span>Words: {wordCount}</span>
                    <span>Complexity: {complexity}</span>
                </div>
            </div>

            <div className="ai-section">
                <h3>📝 AI Summary</h3>
                {isLoading ? (
                    <div className="loading">
                        <div className="loading-spinner"></div>
                        Analyzing content and generating summary...
                    </div>
                ) : (
                    <div className="ai-summary">
                        {summary || 'No summary available. Add more content for better analysis.'}
                    </div>
                )}
            </div>

            <div className="ai-section">
                <h3>🏷️ Suggested Tags</h3>
                <div className="ai-tags">
                    {isLoading ? (
                        <div className="loading">Analyzing keywords...</div>
                    ) : (
                        tags.map((tag, index) => (
                            <span key={index} className="ai-tag">
                                {tag}
                            </span>
                        ))
                    )}
                </div>
            </div>

            <div className="ai-section">
                <h3>🤖 AI Tools</h3>
                <button
                    onClick={generateAIFeatures}
                    disabled={isLoading || wordCount < 10}
                    className="ai-refresh-btn"
                    title={wordCount < 10 ? "Add more content to use AI features" : "Refresh AI analysis"}
                >
                    {isLoading ? '🔄 Analyzing...' : '🔍 Analyze Content'}
                </button>
                {wordCount < 10 && (
                    <div className="ai-warning">
                        Add more content (10+ words) for better AI analysis
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIHelper;