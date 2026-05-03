import React, { useState, useRef } from 'react';


// Icon for the Summarize button
const SparkleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block mr-2">
    <path d="M12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 3L5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 19L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 21L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 5L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 8V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 18V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Icon for the Copy button
const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-5 w-5">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
);

// Icon for "Copied!" confirmation
const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-5 w-5 text-green-500">
        <path d="M20 6 9 17l-5-5" />
    </svg>
);


// --- Main App Component ---
export default function App() {
    // State management
    const [inputText, setInputText] = useState('');
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isCopied, setIsCopied] = useState(false);

    const summaryRef = useRef(null);

    // Example text to demonstrate the app's functionality
    const EXAMPLE_JUDGEMENT = `
IN THE SUPREME COURT OF INDIA
CIVIL ORIGINAL JURISDICTION
WRIT PETITION (CIVIL) NO. 135 OF 2017

Justice K.S. Puttaswamy (Retd.) and Anr. ... Petitioners
Vs.
Union of India and Ors. ... Respondents

JUDGMENT

Dr. D.Y. Chandrachud, J.

The nine judges of this Court have been called upon to decide on the nature of the right to privacy. The issue is whether a right to privacy is guaranteed under the Constitution of India. This reference has arisen out of a challenge to the constitutional validity of the Aadhaar scheme of the Government of India, which requires mandatory biometric data collection. The petitioners contend that the collection of such data is a violation of the fundamental right to privacy.

The Union of India argues that the Constitution does not specifically grant a right to privacy. It relies on previous judgments in M.P. Sharma (1954) and Kharak Singh (1962), which held that the right to privacy is not a fundamental right. The petitioners argue that these judgments are no longer good law and that privacy is an intrinsic part of the right to life and personal liberty under Article 21.

This Court must consider whether privacy is a standalone right, an aspect of other fundamental rights, or not a right at all. The nature of privacy in a digital age is a central question. Technological advancements have made it possible for state and non-state actors to collect and analyze personal data on an unprecedented scale.

After careful consideration of the arguments and the evolution of constitutional law, this Court holds that the right to privacy is a fundamental right. It is intrinsic to the right to life and personal liberty under Article 21 of the Constitution. It is a right to be let alone. The decisions in M.P. Sharma and Kharak Singh, to the extent that they held that the right to privacy is not protected by the Constitution, stand overruled.

The right to privacy is not absolute and is subject to reasonable restrictions for the prevention of crime, public disorder, and the protection of others. However, any such restriction must be based on a law that is just, fair, and reasonable.

The Court concludes that privacy includes at its core the preservation of personal intimacies, the sanctity of family life, marriage, procreation, the home, and sexual orientation. Privacy also connotes a right to be free from unauthorized surveillance and data mining. This judgment will have significant implications for the Aadhaar scheme and other state actions that may impinge upon the privacy of the individual. The matter is now sent back to the original three-judge bench to decide the case on its merits in light of this ruling.
    `.trim();

    // Function to handle the summarization process
    const handleSummarize = async () => {
        if (!inputText.trim()) {
            setError("Please paste a judgment text to summarize.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setSummary('');

        // The prompt is crucial. It guides the AI to produce the desired output.
        const prompt = `
            You are an expert legal analyst. Your task is to provide a clear, concise, and neutral summary of the following court judgment.
            Focus on the core legal question, the arguments from both sides, the court's final ruling, and the key legal reasoning behind the decision.
            Do not include your own opinions or any information not present in the text.
            The summary should be easy for a layperson to understand.

            Judgment Text:
            ---
            ${inputText}
            ---

            Concise Summary:
        `;

        try {
            // API call to Gemini
            let chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
            const payload = { contents: chatHistory };
            const apiKey = import.meta.env.VITE_API_KEY;
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            const result = await response.json();
            
            if (result.candidates && result.candidates.length > 0 &&
                result.candidates[0].content && result.candidates[0].content.parts &&
                result.candidates[0].content.parts.length > 0) {
                const summaryText = result.candidates[0].content.parts[0].text;
                setSummary(summaryText);
            } else {
                throw new Error("The API returned an unexpected response format.");
            }

        } catch (e) {
            console.error(e);
            setError("Failed to generate summary. Please check your connection or try again later.");
        } finally {
            setIsLoading(false);
        }
    };
    
    // Function to load example text into the textarea
    const handleLoadExample = () => {
        setInputText(EXAMPLE_JUDGEMENT);
        setError(null);
        setSummary('');
    };

    // Function to copy the summary to the clipboard
    const handleCopyToClipboard = () => {
        if (summary && summaryRef.current) {
            // Using document.execCommand as a fallback for iframe environments
            const textArea = document.createElement("textarea");
            textArea.value = summary;
            textArea.style.position = "fixed"; // Avoid scrolling to bottom
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
            } catch (err) {
                console.error('Failed to copy text: ', err);
                setError("Failed to copy text to clipboard.");
            }
            document.body.removeChild(textArea);
        }
    };


    return (
        <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
            <div className="container mx-auto px-4 py-8 md:py-12">
                
                {/* --- Header --- */}
                <header className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Court Judgement Summarizer</h1>
                    <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                        Leveraging AI to distill lengthy legal documents into clear and concise summaries.
                    </p>
                </header>

                <main className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
                        
                        {/* --- Input Section --- */}
                        <div>
                            <label htmlFor="judgment-text" className="block text-lg font-semibold text-gray-700 mb-2">
                                Paste Judgment Text Below
                            </label>
                            <textarea
                                id="judgment-text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Enter the full text of the court judgment here..."
                                className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 resize-y"
                            ></textarea>
                            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <button
                                    onClick={handleSummarize}
                                    disabled={isLoading}
                                    className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:bg-blue-300 disabled:cursor-not-allowed transition-all duration-300 shadow-md"
                                >
                                    {isLoading ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Summarizing...
                                        </>
                                    ) : (
                                        <>
                                            <SparkleIcon />
                                            Summarize
                                        </>
                                    )}
                                </button>
                                <button
                                    onClick={handleLoadExample}
                                    className="w-full sm:w-auto text-blue-600 font-semibold hover:underline"
                                >
                                    Or try with an example
                                </button>
                            </div>
                        </div>

                        {/* --- Error Display --- */}
                        {error && (
                            <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg">
                                <strong>Error:</strong> {error}
                            </div>
                        )}

                        {/* --- Output Section --- */}
                        {(summary || isLoading) && (
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Generated Summary</h2>
                                {isLoading ? (
                                    <div className="space-y-4">
                                        <div className="bg-gray-200 h-4 w-full rounded animate-pulse"></div>
                                        <div className="bg-gray-200 h-4 w-5/6 rounded animate-pulse"></div>
                                        <div className="bg-gray-200 h-4 w-full rounded animate-pulse"></div>
                                        <div className="bg-gray-200 h-4 w-3/4 rounded animate-pulse"></div>
                                    </div>
                                ) : (
                                    <div ref={summaryRef} className="bg-gray-100 p-6 rounded-lg prose max-w-none">
                                        {summary.split('\n').map((paragraph, index) => (
                                            <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
                                        ))}
                                    </div>
                                )}
                                
                                {!isLoading && summary && (
                                    <div className="mt-4 text-right">
                                        <button
                                            onClick={handleCopyToClipboard}
                                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                        >
                                            {isCopied ? <CheckIcon /> : <CopyIcon />}
                                            {isCopied ? 'Copied!' : 'Copy to Clipboard'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </main>

                <footer className="text-center mt-12 text-gray-500">
                    <p>DL NLP mini project by Anadi Sharma.</p>
                </footer>
            </div>
        </div>
    );
}
