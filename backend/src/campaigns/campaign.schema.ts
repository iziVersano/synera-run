import { z } from 'zod';

export const CampaignSource = z.enum(['gam','kevel']);
export const CampaignStatus = z.enum(['draft','scheduled','running','paused','completed','failed','archived']);

export const Owner = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().optional(),
});

export const Timeframe = z.object({
  start: z.string(),
  end: z.string().optional(),
  timezone: z.string().optional(),
});

export const DeliveryKPIs = z.object({
  impressions: z.number().optional(),
  clicks: z.number().optional(),
  conversions: z.number().optional(),
  revenue: z.number().optional(),
});

export const KPIStats = z.object({
  ctr: z.number().optional(),
  ecpm: z.number().optional(),
  cpc: z.number().optional(),
  cpa: z.number().optional(),
  viewability: z.number().optional(),
});

export const Campaign = z.object({
  id: z.string(),
  source: CampaignSource,
  externalIds: z.object({
    advertiserId: z.string().optional(),
    orderId: z.string().optional(),
    campaignId: z.string().optional(),
    lineItemIds: z.array(z.string()).optional(),
  }),
  name: z.string(),
  advertiser: z.object({ id: z.string(), name: z.string() }),
  owner: Owner.optional(),
  status: CampaignStatus,
  timeframe: Timeframe,
  tags: z.array(z.string()).optional(),
  budget: z.object({
    currency: z.string(),
    total: z.number().optional(),
    daily: z.number().optional(),
    spent: z.number().optional(),
  }).optional(),
  delivery: z.object({
    servingStatus: z.enum(['delivering','ready','paused','completed','disapproved','limited','unknown']).default('unknown'),
    pacingPct: z.number().optional(),
    delivered: DeliveryKPIs,
    remaining: DeliveryKPIs.optional(),
    kpis: KPIStats.optional(),
  }),
  creatives: z.array(z.object({
    id: z.string(), name: z.string(), type: z.string().optional(), size: z.string().optional(), status: z.string().optional(),
  })).optional(),
  metricsTimeseries: z.array(z.object({
    date: z.string(),
    impressions: z.number().optional(),
    clicks: z.number().optional(),
    revenue: z.number().optional(),
  })).optional(),
  updatedAt: z.string(),
  lastSyncAt: z.string(),
  links: z.object({ ui: z.string().optional() }).optional(),
});

export type Campaign = z.infer<typeof Campaign>;

export const CampaignListResponse = z.object({
  items: z.array(Campaign),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
});

export type CampaignListResponse = z.infer<typeof CampaignListResponse>;

export const CampaignStats = z.object({
  byStatus: z.record(z.string(), z.number()),
  bySource: z.object({ gam: z.number(), kevel: z.number() }),
  ecpm: z.object({ p50: z.number(), p90: z.number() }),
  runsLast30d: z.array(z.object({ date: z.string(), impressions: z.number(), clicks: z.number(), revenue: z.number() })),
});

export type CampaignStats = z.infer<typeof CampaignStats>;
