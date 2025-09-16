import { Injectable } from '@nestjs/common';
import { Campaign, CampaignStats } from './campaign.schema';
import { generateCampaigns } from './campaigns.mock.repo';

@Injectable()
export class CampaignsService {
  private campaigns: Campaign[] = [];

  constructor() {
    if (process.env.MOCK_CAMPAIGNS === 'true') {
      this.campaigns = generateCampaigns(120);
    }
  }

  list(params: {
    page: number; pageSize: number; q?: string; status?: string[]; source?: 'gam'|'kevel'|'all'; owner?: string;
    dateFrom?: string; dateTo?: string; sort?: { field: string; dir: 'asc'|'desc' }
  }): { items: Campaign[]; total: number } {
    let arr = [...this.campaigns];

    if (params.q) {
      const q = params.q.toLowerCase();
      arr = arr.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.advertiser.name.toLowerCase().includes(q) ||
        (c.tags?.some(t => t.toLowerCase().includes(q)) ?? false)
      );
    }
    if (params.status?.length) {
      const set = new Set(params.status);
      arr = arr.filter(c => set.has(c.status));
    }
    if (params.source && params.source !== 'all') {
      arr = arr.filter(c => c.source === params.source);
    }
    if (params.owner) {
      arr = arr.filter(c => c.owner?.id === params.owner);
    }
    if (params.dateFrom) {
      const df = new Date(params.dateFrom).toISOString();
      arr = arr.filter(c => c.updatedAt >= df);
    }
    if (params.dateTo) {
      const dt = new Date(params.dateTo).toISOString();
      arr = arr.filter(c => c.updatedAt <= dt);
    }

    if (params.sort) {
      const { field, dir } = params.sort;
      const mult = dir === 'asc' ? 1 : -1;
      arr.sort((a,b) => {
        const get = (c: Campaign) => {
          switch(field){
            case 'updatedAt': return c.updatedAt;
            case 'name': return c.name;
            case 'pacingPct': return c.delivery.pacingPct ?? 0;
            case 'ecpm': return c.delivery.kpis?.ecpm ?? 0;
            case 'ctr': return c.delivery.kpis?.ctr ?? 0;
            default: return c.updatedAt;
          }
        };
        const av = get(a) as any, bv = get(b) as any;
        if (av < bv) return -1*mult;
        if (av > bv) return 1*mult;
        return 0;
      });
    } else {
      // default: updatedAt desc
      arr.sort((a,b)=> (a.updatedAt < b.updatedAt ? 1 : -1));
    }

    const total = arr.length;
    const start = (params.page - 1) * params.pageSize;
    const end = start + params.pageSize;
    const items = arr.slice(start, end);
    return { items, total };
  }

  get(id: string): Campaign | undefined {
    return this.campaigns.find(c => c.id === id);
  }

  stats(): CampaignStats {
    const byStatus: Record<string, number> = {};
    const bySource = { gam: 0, kevel: 0 };
    const ecpmVals: number[] = [];
    const runsSeries: { date: string; impressions: number; clicks: number; revenue: number }[] = [];

    // aggregate
    const byDate: Record<string, {impressions:number; clicks:number; revenue:number}> = {};
    for (const c of this.campaigns) {
      byStatus[c.status] = (byStatus[c.status] || 0) + 1;
      // @ts-ignore
      bySource[c.source] += 1;
      const ecpm = c.delivery.kpis?.ecpm;
      if (typeof ecpm === 'number') ecpmVals.push(ecpm);

      for (const p of (c.metricsTimeseries || [])) {
        const slot = (byDate[p.date] ||= { impressions:0, clicks:0, revenue:0 });
        slot.impressions += p.impressions || 0;
        slot.clicks += p.clicks || 0;
        slot.revenue += p.revenue || 0;
      }
    }
    const sortedDates = Object.keys(byDate).sort();
    for (const d of sortedDates) {
      runsSeries.push({ date: d, ...byDate[d] });
    }

    const p = (q:number)=>{
      if (ecpmVals.length===0) return 0;
      const sorted = [...ecpmVals].sort((a,b)=>a-b);
      const idx = Math.min(sorted.length-1, Math.floor((q/100)*sorted.length));
      return Number(sorted[idx].toFixed(2));
    }

    return {
      byStatus,
      bySource,
      ecpm: { p50: p(50), p90: p(90) },
      runsLast30d: runsSeries,
    };
  }

  latestUpdatedAtISO(): string {
    return this.campaigns.reduce((acc, c) => c.updatedAt > acc ? c.updatedAt : acc, '1970-01-01T00:00:00.000Z');
  }
}
