import { Injectable } from '@nestjs/common';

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

@Injectable()
export class ForecastService {
  getForecastData(): ForecastResponse {
    // Generate realistic engineering workflow forecasting data
    const baseDate = new Date();
    const data: ForecastData[] = [];
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(baseDate);
      date.setDate(date.getDate() + i);
      
      // Simulate engineering workflow metrics (deployment success rate)
      const baseValue = 85 + Math.sin(i * 0.2) * 10;
      const noise = (Math.random() - 0.5) * 5;
      const value = Math.max(0, Math.min(100, baseValue + noise));
      
      data.push({
        timestamp: date.toISOString(),
        value: Math.round(value * 100) / 100,
        confidence: Math.round((0.8 + Math.random() * 0.2) * 100) / 100,
        trend: value > 88 ? 'up' : value < 82 ? 'down' : 'stable',
      });
    }
    
    return {
      data,
      metadata: {
        period: '30-day forecast',
        accuracy: 0.87,
        lastUpdated: new Date().toISOString(),
      },
    };
  }
}