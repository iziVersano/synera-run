import React from 'react';
import { useCampaigns, useCampaignStats } from './useCampaigns';

const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="px-2 py-0.5 text-xs rounded bg-gray-100 text-gray-700">{children}</span>
);

export const CampaignsList: React.FC = () => {
  const [q, setQ] = React.useState('');
  const [page, setPage] = React.useState(1);
  const pageSize = 20;
  const { data, isLoading } = useCampaigns({ page, pageSize, q });
  const stats = useCampaignStats();

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Campaigns</h2>
        <input
          className="border rounded px-2 py-1 text-sm"
          placeholder="Search name/advertiser/tags"
          value={q}
          onChange={(e) => { setPage(1); setQ(e.target.value); }}
        />
      </div>

      {stats.data && (
        <div className="flex gap-3 mb-4 text-sm">
          <Badge>Total: {Object.values(stats.data.byStatus).reduce((a,b)=>a+b,0)}</Badge>
          <Badge>GAM: {stats.data.bySource.gam}</Badge>
          <Badge>Kevel: {stats.data.bySource.kevel}</Badge>
          <Badge>eCPM p50: {stats.data.ecpm.p50.toFixed(2)}</Badge>
          <Badge>eCPM p90: {stats.data.ecpm.p90.toFixed(2)}</Badge>
        </div>
      )}

      {isLoading && <div>Loading…</div>}
      {!isLoading && data && (
        <>
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Advertiser</th>
                  <th className="py-2 pr-4">Source</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Pacing %</th>
                  <th className="py-2 pr-4">eCPM</th>
                  <th className="py-2 pr-4">Updated</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((c) => (
                  <tr key={c.id} className="border-t">
                    <td className="py-2 pr-4">{c.name}</td>
                    <td className="py-2 pr-4">{c.advertiser.name}</td>
                    <td className="py-2 pr-4 uppercase">{c.source}</td>
                    <td className="py-2 pr-4">{c.status}</td>
                    <td className="py-2 pr-4">{c.delivery.pacingPct ?? 0}%</td>
                    <td className="py-2 pr-4">{c.delivery.kpis?.ecpm?.toFixed?.(2)}</td>
                    <td className="py-2 pr-4">{new Date(c.updatedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between items-center mt-3 text-sm">
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Prev
            </button>
            <div>
              Page {page} of {Math.max(1, Math.ceil((data.total || 0)/pageSize))}
            </div>
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= Math.ceil((data.total || 0)/pageSize)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};
