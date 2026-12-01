import { ALL_CATEGORIES, ALL_REGIONS, type Category, type EventFilter, type Region } from './index';

/**
 * One reading of the filter query string, shared by the page, the .ics feed and
 * the JSON API, so a filtered link copied from the page subscribes to exactly
 * what it showed.
 *   ?category=adventure,roadbook  ?region=Transilvania  ?trax=1  ?from=2027-05-01
 */
export function filterFromParams(p: URLSearchParams): EventFilter {
  const category = (p.get('category') ?? '')
    .split(',').map((s) => s.trim()).filter((s): s is Category => (ALL_CATEGORIES as string[]).includes(s));
  const regionRaw = p.get('region');
  const region = ALL_REGIONS.find((r) => r.toLowerCase() === regionRaw?.toLowerCase()) as Region | undefined;
  const trax = p.get('trax') === '1' || p.get('trax') === 'true';
  const fromRaw = p.get('from');
  const from = fromRaw && /^\d{4}-\d{2}-\d{2}$/.test(fromRaw) ? fromRaw : undefined;
  return { category: category.length ? category : undefined, region, trax: trax || undefined, from };
}

export function paramsFromFilter(f: EventFilter): URLSearchParams {
  const p = new URLSearchParams();
  if (f.category?.length) p.set('category', f.category.join(','));
  if (f.region) p.set('region', f.region);
  if (f.trax) p.set('trax', '1');
  if (f.from) p.set('from', f.from);
  return p;
}
