import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { apiClient } from '../../api/client';
import { addNotification } from '../../store/slices/uiSlice';
import { CreateFeedbackRequest } from '../../types';

const FeedbackForm: React.FC = () => {
  const [formData, setFormData] = useState<CreateFeedbackRequest>({
    message: '',
    sentiment: 'neutral',
    author: '',
    category: 'general',
  });
  const [errors, setErrors] = useState<Partial<CreateFeedbackRequest>>({});

  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const mutation = useMutation({
    mutationFn: (data: CreateFeedbackRequest) => apiClient.createFeedback(data),
    onSuccess: () => {
      // Refresh feedback list
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
      
      // Show success notification
      dispatch(addNotification({
        type: 'success',
        message: 'Feedback submitted successfully!',
      }));
      
      // Reset form
      setFormData({
        message: '',
        sentiment: 'neutral',
        author: '',
        category: 'general',
      });
      setErrors({});
    },
    onError: (error) => {
      dispatch(addNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to submit feedback',
      }));
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<CreateFeedbackRequest> = {};
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length > 500) {
      newErrors.message = 'Message must not exceed 500 characters';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Author name is required';
    } else if (formData.author.length > 100) {
      newErrors.author = 'Author name must not exceed 100 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      mutation.mutate(formData);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof CreateFeedbackRequest]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
          Your Name
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleInputChange}
          className={`input-field ${errors.author ? 'border-error-300 focus:border-error-500 focus:ring-error-500' : ''}`}
          placeholder="Enter your name"
        />
        {errors.author && (
          <p className="mt-1 text-sm text-error-600">{errors.author}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="sentiment" className="block text-sm font-medium text-gray-700 mb-1">
            Sentiment
          </label>
          <select
            id="sentiment"
            name="sentiment"
            value={formData.sentiment}
            onChange={handleInputChange}
            className="input-field"
          >
            <option value="positive">Positive</option>
            <option value="neutral">Neutral</option>
            <option value="negative">Negative</option>
          </select>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="input-field"
          >
            <option value="general">General</option>
            <option value="bug">Bug Report</option>
            <option value="feature">Feature Request</option>
            <option value="performance">Performance</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleInputChange}
          className={`input-field resize-none ${errors.message ? 'border-error-300 focus:border-error-500 focus:ring-error-500' : ''}`}
          placeholder="Share your feedback about the engineering workflow..."
        />
        <div className="flex justify-between mt-1">
          {errors.message && (
            <p className="text-sm text-error-600">{errors.message}</p>
          )}
          <p className="text-sm text-gray-500 ml-auto">
            {formData.message.length}/500
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {mutation.isPending ? (
          <span className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Submitting...
          </span>
        ) : (
          'Submit Feedback'
        )}
      </button>
    </form>
  );
};

export default FeedbackForm;