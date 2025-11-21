import React, { useState } from 'react';
import { submitFeedback } from '../api';
import { Star, Send, CheckCircle } from 'lucide-react';

const FeedbackForm = ({ productId, onFeedbackSubmitted }) => {
    const [name, setName] = useState('');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [hoverRating, setHoverRating] = useState(0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        setSuccess(false);

        try {
            await submitFeedback(productId, { user_name: name, rating, comment });
            setSuccess(true);
            setName('');
            setRating(5);
            setComment('');

            setTimeout(() => {
                setSuccess(false);
                if (onFeedbackSubmitted) {
                    onFeedbackSubmitted();
                }
            }, 2000);
        } catch (err) {
            setError('Failed to submit feedback. Please try again.');
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="mb-5">
                <h3 className="text-lg font-semibold text-slate-900">Write a Review</h3>
                <p className="text-sm text-slate-500 mt-1">Share your experience with this product</p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-4 text-sm">
                    {error}
                </div>
            )}

            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg mb-4 text-sm flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Review submitted successfully!</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Your Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                        placeholder="John Doe"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                                className="p-1 rounded-lg hover:bg-slate-50 transition-all focus:outline-none"
                            >
                                <Star
                                    size={24}
                                    fill={(hoverRating || rating) >= star ? "#F59E0B" : "none"}
                                    className={(hoverRating || rating) >= star ? "text-amber-500" : "text-slate-300"}
                                    strokeWidth={2}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Your Review</label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows="4"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm resize-none"
                        placeholder="Share your thoughts about this product..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting || success}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-2.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                >
                    {submitting ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Submitting...</span>
                        </>
                    ) : success ? (
                        <>
                            <CheckCircle className="w-4 h-4" />
                            <span>Submitted!</span>
                        </>
                    ) : (
                        <>
                            <span>Submit Review</span>
                            <Send size={16} />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default FeedbackForm;
