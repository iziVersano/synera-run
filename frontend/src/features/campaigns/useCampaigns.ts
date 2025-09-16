import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { CampaignListResponse, Campaign, CampaignStats } from '../../types';

export function useCampaigns(params: Record<string, any>) {
  return useQuery<CampaignListResponse>({
    queryKey: ['campaigns', params],
    queryFn: () => apiClient.getCampaigns(params),
    placeholderData: (prev) => prev,
    staleTime: 30_000,
  });
}

export function useCampaign(id: string) {
  return useQuery<Campaign>({
    queryKey: ['campaign', id],
    queryFn: () => apiClient.getCampaign(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useCampaignStats() {
  return useQuery<CampaignStats>({
    queryKey: ['campaign-stats'],
    queryFn: () => apiClient.getCampaignStats(),
    staleTime: 60_000,
  });
}

/**
 * Campaigns forecast for the dashboard:
 * - actual: last 30 days (impressions by default)
 * - forecast: naive 7-day moving average projected 7 days ahead
 */
export function useCampaignsForecast() {
  const { data, isLoading, error } = useQuery<CampaignStats>({
    queryKey: ['campaign-stats'],
    queryFn: () => apiClient.getCampaignStats(),
    staleTime: 60_000,
  });

  const shaped = useMemo(() => {
    if (!data)
      return {
        actual: [] as Array<{ date: string; y: number }>,
        forecast: [] as Array<{ date: string; y: number }>,
      };

    // choose KPI: impressions | clicks | revenue
    const actual = data.runsLast30d.map((p) => ({ date: p.date, y: p.impressions }));

    // 7-day moving average
    const window = 7;
    const ma: number[] = [];
    for (let i = 0; i < actual.length; i++) {
      const start = Math.max(0, i - window + 1);
      const slice = actual.slice(start, i + 1).map((p) => p.y);
      const avg = slice.reduce((a, b) => a + b, 0) / slice.length;
      ma.push(Math.round(avg));
    }

    // project next 7 days flat using the last MA value
    const lastDate = new Date(actual[actual.length - 1]?.date ?? new Date());
    const lastAvg = ma[ma.length - 1] ?? 0;
    const forecast: Array<{ date: string; y: number }> = [];
    for (let i = 1; i <= 7; i++) {
      const d = new Date(lastDate);
      d.setDate(d.getDate() + i);
      forecast.push({ date: d.toISOString().slice(0, 10), y: lastAvg });
    }

    return { actual, forecast };
  }, [data]);

  return { ...shaped, isLoading, error };
}
