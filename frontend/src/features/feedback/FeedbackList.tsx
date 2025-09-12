import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { Feedback } from '../../types';

const FeedbackList: React.FC = () => {
  const { data: feedbacks, isLoading, error } = useQuery({
    queryKey: ['feedback'],
    queryFn: () => apiClient.getRecentFeedback(),
    refetchInterval: 10000, // Refetch every 10 seconds
  });

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-success-100 text-success-800 border-success-200';
      case 'negative':
        return 'bg-error-100 text-error-800 border-error-200';
      case 'neutral':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'bug':
        return '🐛';
      case 'feature':
        return '✨';
      case 'performance':
        return '⚡';
      case 'general':
        return '💬';
      default:
        return '💬';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg h-20"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-error-600">
        <div className="text-lg font-medium">Failed to load feedback</div>
        <div className="text-sm text-gray-500 mt-1">
          {error instanceof Error ? error.message : 'Unknown error occurred'}
        </div>
      </div>
    );
  }

  if (!feedbacks || feedbacks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="text-lg font-medium">No feedback yet</div>
        <div className="text-sm mt-1">Be the first to share your thoughts!</div>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {feedbacks.map((feedback: Feedback) => (
        <div
          key={feedback.id}
          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-lg">{getCategoryIcon(feedback.category)}</span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSentimentColor(
                  feedback.sentiment
                )}`}
              >
                {feedback.sentiment}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              {new Date(feedback.timestamp).toLocaleString()}
            </div>
          </div>
          
          <p className="text-gray-900 mb-2 leading-relaxed">{feedback.message}</p>
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              — {feedback.author}
            </div>
            <div className="text-xs text-gray-500 capitalize">
              {feedback.category}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;