import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { apiClient } from '../../api/client';
import { ForecastData } from '../../types';

const ForecastChart: React.FC = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['forecast'],
    queryFn: () => apiClient.getForecast(),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-gray-600">Loading forecast data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-error-600">
        <div className="text-center">
          <div className="text-lg font-medium">Failed to load forecast data</div>
          <div className="text-sm text-gray-500 mt-1">
            {error instanceof Error ? error.message : 'Unknown error occurred'}
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const chartData = data.data.map((item: ForecastData) => ({
    ...item,
    date: new Date(item.timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    confidenceRange: item.confidence * 100,
  }));

  return (
    <div className="space-y-4">
      {/* Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-primary-50 rounded-lg p-4">
          <div className="text-sm font-medium text-primary-600">Current Success Rate</div>
          <div className="text-2xl font-bold text-primary-700">
            {data.data[data.data.length - 1]?.value.toFixed(1)}%
          </div>
        </div>
        <div className="bg-success-50 rounded-lg p-4">
          <div className="text-sm font-medium text-success-600">Forecast Accuracy</div>
          <div className="text-2xl font-bold text-success-700">
            {(data.metadata.accuracy * 100).toFixed(1)}%
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm font-medium text-gray-600">Period</div>
          <div className="text-2xl font-bold text-gray-700">
            {data.metadata.period}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              domain={[0, 100]}
            />
            <Tooltip 
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                      <p className="font-medium">{label}</p>
                      <p className="text-primary-600">
                        Success Rate: {data.value.toFixed(1)}%
                      </p>
                      <p className="text-gray-600">
                        Confidence: {(data.confidence * 100).toFixed(1)}%
                      </p>
                      <p className="text-sm text-gray-500">
                        Trend: {data.trend}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, fill: '#1d4ed8' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Last Updated */}
      <div className="text-sm text-gray-500 text-right">
        Last updated: {new Date(data.metadata.lastUpdated).toLocaleString()}
      </div>
    </div>
  );
};

export default ForecastChart;