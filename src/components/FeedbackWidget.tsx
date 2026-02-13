'use client';

import { useState } from 'react';

export function FeedbackWidget() {
    const [submitted, setSubmitted] = useState(false);
    const [feedback, setFeedback] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setTimeout(() => {
            setSubmitted(true);
        }, 500);
    };

    return (
        <div className="mt-12 border-t pt-8">
            <h3 className="text-lg font-bold">Feedback</h3>
            {!submitted ? (
                <form onSubmit={handleSubmit}>
                    <textarea
                        data-testid="feedback-input"
                        className="w-full border p-2 mt-2 rounded dark:bg-gray-800 dark:border-gray-700"
                        placeholder="Was this helpful?"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        required
                    />
                    <button
                        type="submit"
                        data-testid="feedback-submit"
                        className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
                    >
                        Submit Feedback
                    </button>
                </form>
            ) : (
                <div data-testid="feedback-success-message" className="text-green-500 mt-2 font-medium">
                    Thank you for your feedback!
                </div>
            )}
        </div>
    );
}
