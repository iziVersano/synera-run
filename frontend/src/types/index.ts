export interface ForecastData {
  timestamp: string;
  value: number;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ForecastResponse {
  data: ForecastData[];
  metadata: {
    period: string;
    accuracy: number;
    lastUpdated: string;
  };
}

export interface Feedback {
  id: string;
  message: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  author: string;
  timestamp: string;
  category: 'bug' | 'feature' | 'performance' | 'general';
}

export interface CreateFeedbackRequest {
  message: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  author: string;
  category: 'bug' | 'feature' | 'performance' | 'general';
}