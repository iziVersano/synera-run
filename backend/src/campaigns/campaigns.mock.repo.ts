import { faker } from '@faker-js/faker';
import { Campaign } from './campaign.schema';

// deterministic seed
faker.seed(42);

const owners = [
  { id: 'u1', name: 'Alex Martin', email: 'alex@acme.com' },
  { id: 'u2', name: 'Sam Rivera', email: 'sam@acme.com' },
  { id: 'u3', name: 'Lee Wong', email: 'lee@acme.com' },
  { id: 'u4', name: 'Dana Cohen', email: 'dana@acme.com' },
  { id: 'u5', name: 'Jordan Kim', email: 'jordan@acme.com' },
  { id: 'u6', name: 'Noa Levi', email: 'noa@acme.com' },
];

function rand<T>(arr: T[]): T { return arr[Math.floor(Math.random()*arr.length)]; }

function buildSeries(): { date: string; impressions: number; clicks: number; revenue: number }[] {
  const days = 30;
  const today = new Date();
  const out = [];
  let baseImp = faker.number.int({min: 2000, max: 20000});
  for (let i = days-1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate()-i);
    const impressions = Math.max(0, Math.round(baseImp * (0.7 + Math.random()*0.6)));
    const clicks = Math.round(impressions * (0.01 + Math.random()*0.02));
    const revenue = parseFloat((impressions/1000 * (3 + Math.random()*7)).toFixed(2));
    out.push({ date: d.toISOString().slice(0,10), impressions, clicks, revenue });
  }
  return out;
}

export function generateCampaigns(count = 120): Campaign[] {
  const items: Campaign[] = [];
  for (let i=0; i<count; i++) {
    const source = Math.random() < 0.5 ? 'gam' : 'kevel';
    const statusPool = ['draft','scheduled','running','paused','completed','failed','archived'];
    const statusWeights = [0.05,0.1,0.35,0.2,0.2,0.05,0.05];
    // pick status by weight
    let r = Math.random(); let acc = 0; let status = 'running' as Campaign['status'];
    for (let j=0;j<statusPool.length;j++){ acc += statusWeights[j]; if (r <= acc){ status = statusPool[j] as Campaign['status']; break; } }

    const tfStart = faker.date.between({ from: '2024-10-01T00:00:00.000Z', to: '2025-06-01T00:00:00.000Z' });
    const tfEnd = Math.random() < 0.7 ? faker.date.between({ from: tfStart, to: '2025-12-31T00:00:00.000Z' }) : undefined;
    const series = buildSeries();
    const deliveredImps = series.reduce((a,b)=>a+b.impressions,0);
    const deliveredClicks = series.reduce((a,b)=>a+b.clicks,0);
    const deliveredRevenue = parseFloat(series.reduce((a,b)=>a+b.revenue,0).toFixed(2));
    const goalImps = faker.number.int({min: deliveredImps, max: deliveredImps*1.6});
    const pacingPct = Math.min(100, Math.round((deliveredImps / (goalImps || 1)) * 100));

    const ecpm = parseFloat(((deliveredRevenue / Math.max(1, deliveredImps)) * 1000).toFixed(2));
    const ctr = parseFloat(((deliveredClicks / Math.max(1, deliveredImps)) * 100).toFixed(2));

    const updatedAt = faker.date.recent({ days: 2 }).toISOString();
    const lastSyncAt = faker.date.recent({ days: 2 }).toISOString();

    items.push({
      id: faker.string.uuid(),
      source,
      externalIds: { advertiserId: faker.string.numeric(6), orderId: faker.string.numeric(6) },
      name: faker.commerce.productName() + ' Campaign',
      advertiser: { id: faker.string.numeric(6), name: faker.company.name() },
      owner: rand(owners),
      status: status as any,
      timeframe: { start: tfStart.toISOString(), end: tfEnd?.toISOString(), timezone: 'UTC' },
      tags: faker.helpers.arrayElements(['brand','retargeting','prospecting','video','display','mobile'], faker.number.int({min:1,max:3})),
      budget: { currency: 'EUR', total: faker.number.int({min: 5000, max: 150000}), spent: Math.round(deliveredRevenue) },
      delivery: {
        servingStatus: status === 'running' ? 'delivering' : (status === 'paused' ? 'paused' : (status === 'completed' ? 'completed' : 'ready')),
        pacingPct,
        delivered: { impressions: deliveredImps, clicks: deliveredClicks, revenue: deliveredRevenue },
        remaining: { impressions: Math.max(0, goalImps - deliveredImps) },
        kpis: { ecpm, ctr },
      },
      creatives: [{ id: faker.string.uuid(), name: '300x250 HTML5', type: 'display', size: '300x250', status: 'approved' }],
      metricsTimeseries: series,
      updatedAt,
      lastSyncAt,
      links: { ui: 'https://example.com' },
    });
  }
  return items;
}
