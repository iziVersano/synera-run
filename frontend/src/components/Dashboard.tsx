import React from 'react';
import ForecastChart from '../features/forecast/ForecastChart';
import FeedbackList from '../features/feedback/FeedbackList';
import FeedbackForm from '../features/feedback/FeedbackForm';

const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Forecast Section */}
      <div className="lg:col-span-2">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Deployment Success Forecast
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Real-time</span>
            </div>
          </div>
          <ForecastChart />
        </div>
      </div>

      {/* Feedback Section */}
      <div>
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Recent Feedback
          </h2>
          <FeedbackList />
        </div>
      </div>

      {/* Feedback Form */}
      <div>
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Submit Feedback
          </h2>
          <FeedbackForm />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;