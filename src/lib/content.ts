import { getCollection, type CollectionEntry } from 'astro:content';
import type { GaugeId } from '../data/site';

export type WritingEntry = CollectionEntry<'writings'>;
export type ProjectEntry = CollectionEntry<'projects'>;
export type ProjectDocEntry = CollectionEntry<'projectDocs'>;

export interface ResolvedProject {
  slug: string;
  entry: ProjectEntry;
  docs: Array<{
    slug: string;
    entry: ProjectDocEntry;
  }>;
}

export interface RelatedLink {
  title: string;
  href: string;
  kind: 'Poema' | 'Ensayo' | 'Proyecto';
  area: string;
}

/** Extract project folder slug from an entry id like "poop-manager/index" or "poop-manager" */
export function extractProjectSlug(id: string): string {
  return id.split('/')[0];
}

/** Extract subpage doc slug from an entry id like "poop-manager/01-hardware" -> "hardware" */
export function extractDocSlug(id: string): string {
  const parts = id.split('/');
  const filename = parts[parts.length - 1] ?? id;
  return filename.replace(/^\d+-/, '');
}

export async function getAllWritings(): Promise<WritingEntry[]> {
  const items = await getCollection('writings', ({ data }) => !data.draft);
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getAllProjects(): Promise<ResolvedProject[]> {
  const [projects, docs] = await Promise.all([
    getCollection('projects', ({ data }) => !data.draft),
    getCollection('projectDocs'),
  ]);

  const docsByProject = new Map<string, Array<{ slug: string; entry: ProjectDocEntry }>>();
  for (const doc of docs) {
    const projSlug = extractProjectSlug(doc.id);
    const list = docsByProject.get(projSlug) ?? [];
    list.push({ slug: extractDocSlug(doc.id), entry: doc });
    docsByProject.set(projSlug, list);
  }

  for (const list of docsByProject.values()) {
    list.sort((a, b) => a.entry.data.order - b.entry.data.order);
  }

  return projects
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((entry) => {
      const slug = extractProjectSlug(entry.id);
      return {
        slug,
        entry,
        docs: docsByProject.get(slug) ?? [],
      };
    });
}

export function filterByGauge<T extends { data: { gauges: GaugeId[] } }>(
  items: T[],
  gauge: 'all' | GaugeId
): T[] {
  if (gauge === 'all') return items;
  return items.filter((item) => item.data.gauges.includes(gauge));
}

/**
 * Automatically resolves related content for a writing entry.
 * 1. Validates explicit `related` slugs (throws on broken reference at build time!).
 * 2. If fewer than 3, fills intelligently using shared gauges/areas.
 */
export async function getRelatedForWriting(
  current: WritingEntry,
  limit = 3
): Promise<RelatedLink[]> {
  const [writings, projects] = await Promise.all([
    getAllWritings(),
    getAllProjects(),
  ]);

  const writingMap = new Map(writings.map((w) => [w.id, w]));
  const projectMap = new Map(projects.map((p) => [p.slug, p]));
  const results: RelatedLink[] = [];
  const seen = new Set<string>([current.id]);

  // 1. Explicit related slugs (build-time validated)
  if (current.data.related) {
    for (const ref of current.data.related) {
      if (seen.has(ref)) continue;
      const w = writingMap.get(ref);
      if (w) {
        seen.add(ref);
        results.push({
          title: w.data.title,
          href: `/escritos/${w.id}/`,
          kind: w.data.format === 'poem' ? 'Poema' : 'Ensayo',
          area: w.data.area,
        });
        continue;
      }
      const p = projectMap.get(ref);
      if (p) {
        seen.add(ref);
        results.push({
          title: p.entry.data.title,
          href: `/implicaciones/${p.slug}/`,
          kind: 'Proyecto',
          area: p.entry.data.area,
        });
        continue;
      }
      throw new Error(
        `[gauge-life] Referencia relacionada inexistente "${ref}" en "${current.id}".`
      );
    }
  }

  // 2. Auto-fill by shared gauges & area
  if (results.length < limit) {
    const scored = writings
      .filter((w) => !seen.has(w.id))
      .map((w) => {
        const sharedGauges = w.data.gauges.filter((g) =>
          current.data.gauges.includes(g)
        ).length;
        const sameArea = w.data.area === current.data.area ? 2 : 0;
        return { w, score: sharedGauges * 2 + sameArea };
      })
      .sort(
        (a, b) =>
          b.score - a.score || b.w.data.date.getTime() - a.w.data.date.getTime()
      );

    for (const { w } of scored) {
      if (results.length >= limit) break;
      seen.add(w.id);
      results.push({
        title: w.data.title,
        href: `/escritos/${w.id}/`,
        kind: w.data.format === 'poem' ? 'Poema' : 'Ensayo',
        area: w.data.area,
      });
    }
  }

  return results.slice(0, limit);
}

/** Resolves related links (writings + other projects) for a project hub */
export async function getRelatedForProject(
  current: ResolvedProject,
  limit = 3
): Promise<RelatedLink[]> {
  const [writings, projects] = await Promise.all([
    getAllWritings(),
    getAllProjects(),
  ]);

  const writingMap = new Map(writings.map((w) => [w.id, w]));
  const results: RelatedLink[] = [];

  for (const wSlug of current.entry.data.relatedWritings) {
    const w = writingMap.get(wSlug);
    if (!w) {
      throw new Error(
        `[gauge-life] Escrito relacionado inexistente "${wSlug}" en proyecto "${current.slug}".`
      );
    }
    results.push({
      title: w.data.title,
      href: `/escritos/${w.id}/`,
      kind: w.data.format === 'poem' ? 'Poema' : 'Ensayo',
      area: w.data.area,
    });
  }

  for (const p of projects) {
    if (results.length >= limit) break;
    if (p.slug === current.slug) continue;
    results.push({
      title: p.entry.data.title,
      href: `/implicaciones/${p.slug}/`,
      kind: 'Proyecto',
      area: p.entry.data.area,
    });
  }

  return results.slice(0, limit);
}
