// AI utilities with improved summarization
// In a real application, integrate with AI APIs like OpenAI, Groq, etc.

// Improved text preprocessing
const preprocessText = (text) => {
    if (!text) return '';

    return text
        .replace(/[^\w\s.!?]/g, ' ') // Remove special chars but keep sentence endings
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();
};

// Calculate word frequency
const calculateWordFrequencies = (text) => {
    const words = text.toLowerCase().split(/\s+/);
    const frequencies = {};

    words.forEach(word => {
        if (word.length > 3) { // Only consider words longer than 3 characters
            frequencies[word] = (frequencies[word] || 0) + 1;
        }
    });

    return frequencies;
};

// Score sentences based on important words and position
const scoreSentences = (sentences, wordFrequencies) => {
    return sentences.map((sentence, index) => {
        const words = sentence.toLowerCase().split(/\s+/);
        let score = 0;

        // Score based on word frequencies
        words.forEach(word => {
            if (wordFrequencies[word]) {
                score += wordFrequencies[word];
            }
        });

        // Boost score for sentences at the beginning (often contain main ideas)
        const positionWeight = Math.max(0.1, 1 - (index / sentences.length));
        score *= positionWeight;

        // Penalize very short sentences
        if (words.length < 5) score *= 0.5;

        // Boost sentences with important indicators
        if (sentence.match(/(important|crucial|essential|key|main|primary)/i)) {
            score *= 1.5;
        }

        // Boost sentences that look like conclusions
        if (sentence.match(/(in conclusion|therefore|thus|as a result|finally)/i)) {
            score *= 1.3;
        }

        return {
            sentence: sentence.trim(),
            score,
            index
        };
    });
};

// Improved summary generation
// Create intelligent summary by understanding content
export const generateSummary = async (text) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!text || text.trim().length === 0) {
        return "📝 No content available for summarization.";
    }

    const cleanText = preprocessText(text);

    if (cleanText.length < 80) {
        return "📋 Content is quite brief. Here's the main point:\n" + cleanText;
    }

    try {
        const sentences = cleanText.split(/[.!?]+/).filter(s => s.trim().length > 15);

        if (sentences.length <= 2) {
            return "📄 Key points:\n• " + sentences.join('\n• ');
        }

        // Analyze the content to understand what it's about
        const wordFrequencies = calculateWordFrequencies(cleanText);
        const totalWords = cleanText.split(/\s+/).length;

        // Identify the main topic by finding most frequent meaningful words
        const topWords = Object.entries(wordFrequencies)
            .filter(([word, count]) => count > 1 && word.length > 4)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([word]) => word);

        // Create a summary based on content analysis
        let summary = "";

        if (totalWords < 300) {
            // For shorter content, focus on main ideas
            const mainIdea = sentences[0]; // First sentence often contains main idea
            const supportingPoint = sentences.find(s =>
                topWords.some(word => s.toLowerCase().includes(word)) &&
                s !== mainIdea
            ) || sentences[Math.floor(sentences.length / 2)];

            summary = `Main idea: ${mainIdea}. ${supportingPoint}`;
        } else {
            // For longer content, create a concise overview
            const intro = sentences[0];
            const keyFinding = sentences.find(s =>
                s.toLowerCase().includes(topWords[0]) &&
                s.length > 20 && s.length < 100
            ) || sentences[Math.floor(sentences.length * 0.3)];

            const conclusion = sentences[sentences.length - 1];

            summary = `Overview: ${intro} Key finding: ${keyFinding} Conclusion: ${conclusion}`;
        }

        // Clean and format the summary
        summary = summary
            .replace(/\s+/g, ' ')
            .replace(/(Overview:|Key finding:|Conclusion:|Main idea:)/g, '\n• $1')
            .trim();

        // Ensure it's concise
        if (summary.length > 250) {
            const sentencesInSummary = summary.split('. ');
            if (sentencesInSummary.length > 2) {
                summary = sentencesInSummary.slice(0, 2).join('. ');
            }
            summary = summary.substring(0, 247) + '...';
        }

        if (!summary.endsWith('.') && !summary.endsWith('...')) {
            summary += '.';
        }

        return `📊 Summary:\n${summary}`;

    } catch (error) {
        console.error('Summary generation error:', error);
        return "❌ Unable to create summary. Please try again with different content.";
    }
};

// Improved tag generation
export const generateTags = async (text) => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!text) return ['note', 'text', 'document'];

    try {
        const processedText = preprocessText(text);
        const words = processedText.toLowerCase().split(/\s+/);

        // Common words to exclude
        const stopWords = new Set([
            'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
            'of', 'with', 'by', 'this', 'that', 'these', 'those', 'is', 'are', 'was',
            'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will',
            'would', 'could', 'should', 'may', 'might', 'must', 'can'
        ]);

        // Calculate word frequencies
        const wordFreq = {};
        words.forEach(word => {
            if (word.length > 3 && !stopWords.has(word)) {
                wordFreq[word] = (wordFreq[word] || 0) + 1;
            }
        });

        // Prioritize nouns and important words (simple heuristic)
        const sortedWords = Object.keys(wordFreq)
            .filter(word => wordFreq[word] > 1 || word.length > 5) // Must appear multiple times or be longer
            .sort((a, b) => {
                // Sort by frequency, then by length (longer words often more specific)
                if (wordFreq[b] !== wordFreq[a]) {
                    return wordFreq[b] - wordFreq[a];
                }
                return b.length - a.length;
            })
            .slice(0, 5)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1)); // Capitalize

        // Fallback tags if not enough meaningful words
        if (sortedWords.length < 3) {
            const additionalTags = ['Important', 'Notes', 'Document', 'Personal', 'Work'];
            while (sortedWords.length < 3 && additionalTags.length > 0) {
                const tag = additionalTags.shift();
                if (!sortedWords.includes(tag)) {
                    sortedWords.push(tag);
                }
            }
        }

        return sortedWords.length > 0 ? sortedWords : ['Note', 'Text', 'Document'];

    } catch (error) {
        console.error('Tag generation error:', error);
        return ['Note', 'Content', 'Text'];
    }
};

// Improved term highlighting
export const highlightTerms = (text) => {
    if (!text) return;

    try {
        // This would typically modify the DOM
        // For React, we might handle this differently
        console.log('Highlighting important terms in text');

        // In a real implementation, this would:
        // 1. Identify key terms using TF-IDF or similar
        // 2. Add highlighting spans to the editor content
        // 3. Add tooltip functionality

    } catch (error) {
        console.error('Term highlighting error:', error);
    }
};

// Improved grammar checking
export const checkGrammar = (text) => {
    if (!text) return;

    try {
        // This would typically modify the DOM
        // For React, we might handle this differently
        console.log('Checking grammar in text');

        // In a real implementation, this would:
        // 1. Use a grammar checking library or API
        // 2. Identify potential errors
        // 3. Add error highlighting to the editor

    } catch (error) {
        console.error('Grammar check error:', error);
    }
};

// New function to analyze text complexity
export const analyzeTextComplexity = (text) => {
    if (!text) return 'Unknown';

    const wordCount = text.split(/\s+/).length;
    const sentenceCount = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const avgSentenceLength = sentenceCount > 0 ? wordCount / sentenceCount : 0;

    if (wordCount < 50) return 'Very Simple';
    if (wordCount < 200) return 'Simple';
    if (avgSentenceLength > 25) return 'Complex';
    if (avgSentenceLength > 15) return 'Moderate';
    return 'Simple';
};