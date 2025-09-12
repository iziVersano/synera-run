import { ForecastResponse, Feedback, CreateFeedbackRequest } from '../types';

const API_BASE_URL = '/api';

class ApiClient {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    return response.json();
  }

  async getForecast(): Promise<ForecastResponse> {
    return this.request<ForecastResponse>('/forecast');
  }

  async getRecentFeedback(): Promise<Feedback[]> {
    return this.request<Feedback[]>('/feedback/recent');
  }

  async createFeedback(feedback: CreateFeedbackRequest): Promise<Feedback> {
    return this.request<Feedback>('/feedback', {
      method: 'POST',
      body: JSON.stringify(feedback),
    });
  }
}

export const apiClient = new ApiClient();