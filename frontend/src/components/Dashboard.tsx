import React from 'react';
import ForecastChart from '../features/forecast/ForecastChart';
import FeedbackList from '../features/feedback/FeedbackList';
import FeedbackForm from '../features/feedback/FeedbackForm';
import { useCampaignsForecast } from '../features/campaigns/useCampaigns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const Dashboard: React.FC = () => {
  // campaigns trend + simple forecast (from /campaigns/stats/rollup)
  const { actual: campActual, forecast: campForecast } = useCampaignsForecast();

  // shape chart data: one row per date with optional series values
  const campaignsChartData = React.useMemo(() => {
    const map: Record<string, any> = {};
    (campActual || []).forEach((p) => {
      map[p.date] = { date: p.date, campActual: p.y };
    });
    (campForecast || []).forEach((p) => {
      map[p.date] = { ...(map[p.date] || { date: p.date }), campForecast: p.y };
    });
    return Object.values(map).sort((a: any, b: any) => (a.date < b.date ? -1 : 1));
  }, [campActual, campForecast]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Forecast Section (existing app forecast) */}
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

      {/* Campaigns Forecast (new) */}
      <div className="lg:col-span-2">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Campaigns Forecast (Impressions)
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Campaigns</span>
            </div>
          </div>

          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <LineChart data={campaignsChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="campActual" name="Campaigns (actual)" dot={false} />
                <Line
                  type="monotone"
                  dataKey="campForecast"
                  name="Campaigns (forecast)"
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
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
