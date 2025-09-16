import { ForecastResponse, Feedback, CreateFeedbackRequest } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL as string;
if (!API_BASE_URL) throw new Error('VITE_API_URL is not defined');

function getToken() {
  try { return localStorage.getItem('token') || ''; } catch { return ''; }
}

class ApiClient {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> | undefined),
    };

    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(url, { ...options, headers });

    if (res.status === 401) {
      try { localStorage.removeItem('token'); } catch {}
      throw new Error('Unauthorized');
    }

    if (!res.ok) {
      const text = (await res.text()) || res.statusText;
      throw new Error(`${res.status}: ${text}`);
    }

    // Some endpoints might have 204 (no content)
    if (res.status === 204) return undefined as unknown as T;
    return res.json() as Promise<T>;
  }

  // --- AUTH ---
  async login(username: string, password: string): Promise<{ access_token: string }> {
    return this.request('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
  }
  async register(username: string, password: string, email: string) {
    return this.request('/auth/register', { method: 'POST', body: JSON.stringify({ username, password, email }) });
  }
  async profile() {
    return this.request('/auth/profile');
  }

  // --- Existing endpoints ---
  async getForecast(): Promise<ForecastResponse> { return this.request<ForecastResponse>('/forecast'); }
  async getCampaigns(params: Record<string, any> = {}) {
    const q = new URLSearchParams(params as any).toString();
    return this.request(`/campaigns${q ? `?${q}` : ''}`);
  }
  async getCampaignsRollup() { return this.request(`/campaigns/stats/rollup`); }
  async getRecentFeedback(): Promise<Feedback[]> { return this.request<Feedback[]>('/feedback/recent'); }
  async createFeedback(feedback: CreateFeedbackRequest): Promise<Feedback> {
    return this.request<Feedback>('/feedback', { method: 'POST', body: JSON.stringify(feedback) });
  }
}

export const apiClient = new ApiClient();
