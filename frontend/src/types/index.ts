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


export type CampaignSource = 'gam' | 'kevel';
export type CampaignStatus = 'draft'|'scheduled'|'running'|'paused'|'completed'|'failed'|'archived';

export interface Campaign {
  id: string;
  source: CampaignSource;
  externalIds?: { advertiserId?: string; orderId?: string; campaignId?: string; lineItemIds?: string[] };
  name: string;
  advertiser: { id: string; name: string };
  owner?: { id: string; name: string; email?: string };
  status: CampaignStatus;
  timeframe: { start: string; end?: string; timezone?: string };
  tags?: string[];
  budget?: { currency: string; total?: number; daily?: number; spent?: number };
  delivery: {
    servingStatus: 'delivering'|'ready'|'paused'|'completed'|'disapproved'|'limited'|'unknown';
    pacingPct?: number;
    delivered: { impressions?: number; clicks?: number; conversions?: number; revenue?: number };
    remaining?: { impressions?: number; clicks?: number; conversions?: number; revenue?: number };
    kpis?: { ctr?: number; ecpm?: number; cpc?: number; cpa?: number; viewability?: number };
  };
  creatives?: Array<{ id: string; name: string; type?: string; size?: string; status?: string }>;
  metricsTimeseries?: Array<{ date: string; impressions?: number; clicks?: number; revenue?: number }>;
  updatedAt: string;
  lastSyncAt: string;
}

export interface CampaignListResponse {
  items: Campaign[];
  page: number;
  pageSize: number;
  total: number;
}

export interface CampaignStats {
  byStatus: Record<string, number>;
  bySource: { gam: number; kevel: number };
  ecpm: { p50: number; p90: number };
  runsLast30d: Array<{ date: string; impressions: number; clicks: number; revenue: number }>; 
}
