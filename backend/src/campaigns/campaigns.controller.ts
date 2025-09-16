import { Controller, Get, Header, Headers, Param, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { CampaignsService } from './campaigns.service';
import { CampaignListResponse, Campaign } from './campaign.schema';
import { computeWeakEtag } from './etag.util';

@Controller('campaigns')
export class CampaignsController {
  constructor(private readonly svc: CampaignsService) {}

  @Get()
  async list(
    @Res() res: Response,
    @Query('page') page = '1',
    @Query('pageSize') pageSize = '20',
    @Query('q') q?: string,
    @Query('status') status?: string | string[],
    @Query('source') source: 'gam'|'kevel'|'all' = 'all',
    @Query('owner') owner?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
    @Query('sort') sort?: string,
    @Headers('if-none-match') ifNoneMatch?: string,
  ) {
    const statuses = Array.isArray(status) ? status : (status ? [status] : []);
    let sortField: string | undefined; let sortDir: 'asc'|'desc'|undefined;
    if (sort && sort.includes(':')) {
      const [f, d] = sort.split(':');
      sortField = f as any; sortDir = (d === 'asc' ? 'asc' : 'desc');
    }

    const pageNum = Math.max(1, parseInt(page as any, 10) || 1);
    const ps = Math.min(100, Math.max(1, parseInt(pageSize as any, 10) || 20));

    const { items, total } = this.svc.list({
      page: pageNum, pageSize: ps, q, status: statuses, source, owner, dateFrom, dateTo,
      sort: sortField ? { field: sortField, dir: sortDir! } : undefined,
    });

    const latest = this.svc.latestUpdatedAtISO();
    const etag = computeWeakEtag({ q, status: statuses, source, owner, dateFrom, dateTo, sort, total, latestUpdatedAtISO: latest });

    if (ifNoneMatch && ifNoneMatch === etag) {
      res.status(304).end();
      return;
    }

    res.setHeader('ETag', etag);
    res.setHeader('X-Total-Count', total.toString());
    res.json({ items, page: pageNum, pageSize: ps, total });
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<Campaign> {
    const c = this.svc.get(id);
    if (!c) { throw new Error('Not found'); }
    return c;
  }

  @Get('stats/rollup')
  async stats() {
    return this.svc.stats();
  }

  @Get('health')
  health() { return { ok: true }; }
}
