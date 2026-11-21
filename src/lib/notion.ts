/**
 * Server-only access to the blog's Notion database.
 *
 * The token never reaches the browser: this module is only imported from
 * getStaticProps / getServerSideProps, and every page ships without React's
 * client runtime. Set NOTION_TOKEN and NOTION_DATABASE_ID in Vercel; the old
 * NEXT_PUBLIC_* names are still read so a deploy does not break before the
 * variables are renamed.
 */

const NOTION_API = 'https://api.notion.com/v1';
const NOTION_VERSION = '2022-06-28';

export interface Post {
  id: string;
  title: string;
  description: string;
  image: string | null;
  tags: string[];
  created: string;
}

export interface PostQuery {
  /** Words the title must contain. */
  q?: string;
  /** One tag the post must carry. */
  tag?: string;
  /** How many posts to return, newest first. */
  limit?: number;
}

/* ------------------------------------------------------------------ */
/* Notion response shapes (only the fields this site reads)            */
/* ------------------------------------------------------------------ */

interface RichText {
  plain_text?: string;
}

export interface NotionCover {
  type?: string;
  external?: { url?: string };
  file?: { url?: string };
}

export interface NotionPage {
  id: string;
  created_time?: string;
  cover?: NotionCover | null;
  properties?: {
    Name?: { title?: RichText[] };
    Description?: { rich_text?: RichText[] };
    Tags?: { multi_select?: { name: string }[] };
    Created?: { created_time?: string };
    status?: { status?: { name?: string } | null };
  };
}

/* ------------------------------------------------------------------ */
/* Pure mapping (tested in notion.test.ts)                             */
/* ------------------------------------------------------------------ */

const plain = (parts?: RichText[]): string =>
  (parts ?? [])
    .map((p) => p.plain_text ?? '')
    .join('')
    .trim();

export function coverUrl(cover?: NotionCover | null): string | null {
  if (!cover) return null;
  const url = cover.type === 'file' ? cover.file?.url : cover.external?.url;
  return url || null;
}

/** Maps one database row to a Post; a missing description or cover no longer breaks the list. */
export function toPost(page: NotionPage): Post {
  const props = page.properties ?? {};
  return {
    id: page.id,
    title: plain(props.Name?.title) || 'Untitled',
    description: plain(props.Description?.rich_text),
    image: coverUrl(page.cover),
    tags: (props.Tags?.multi_select ?? []).map((t) => t.name),
    created: props.Created?.created_time ?? page.created_time ?? '',
  };
}

export function isPublic(page: NotionPage): boolean {
  return page.properties?.status?.status?.name === 'Public';
}

/** The database filter for public posts, optionally narrowed by title words and one tag. */
export function buildFilter({ q, tag }: PostQuery): object {
  const and: object[] = [{ property: 'status', status: { equals: 'Public' } }];
  const words = q?.trim();
  if (words) and.push({ property: 'Name', title: { contains: words } });
  const t = tag?.trim();
  if (t) and.push({ property: 'Tags', multi_select: { contains: t } });
  return { and };
}

/* ------------------------------------------------------------------ */
/* API calls                                                           */
/* ------------------------------------------------------------------ */

function credentials() {
  const token =
    process.env.NOTION_TOKEN ?? process.env.NEXT_PUBLIC_NOTION_TOKEN;
  const database =
    process.env.NOTION_DATABASE_ID ?? process.env.NEXT_PUBLIC_NOTION_DATABATE; // the old, misspelled name
  return token && database ? { token, database } : null;
}

async function notion<T>(
  path: string,
  token: string,
  init?: { method?: string; body?: object },
): Promise<T> {
  const res = await fetch(`${NOTION_API}${path}`, {
    method: init?.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
    },
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });
  if (!res.ok) {
    throw new Error(`Notion ${path} answered ${res.status}`);
  }
  return (await res.json()) as T;
}

/** Public posts, newest first. Returns [] when Notion is not configured or fails. */
export async function getPosts(query: PostQuery = {}): Promise<Post[]> {
  const creds = credentials();
  if (!creds) return [];
  try {
    const data = await notion<{ results?: NotionPage[] }>(
      `/databases/${creds.database}/query`,
      creds.token,
      {
        method: 'POST',
        body: {
          filter: buildFilter(query),
          sorts: [{ timestamp: 'created_time', direction: 'descending' }],
          page_size: Math.min(query.limit ?? 100, 100),
        },
      },
    );
    return (data.results ?? []).map(toPost);
  } catch (err) {
    console.error(err); // eslint-disable-line no-console
    return [];
  }
}

/** The tag names defined on the database, in Notion's order. */
export async function getTags(): Promise<string[]> {
  const creds = credentials();
  if (!creds) return [];
  try {
    const db = await notion<{
      properties?: {
        Tags?: { multi_select?: { options?: { name: string }[] } };
      };
    }>(`/databases/${creds.database}`, creds.token);
    return (db.properties?.Tags?.multi_select?.options ?? []).map(
      (o) => o.name,
    );
  } catch (err) {
    console.error(err); // eslint-disable-line no-console
    return [];
  }
}

/** One post's metadata, or null when it does not exist or is not public. */
export async function getPost(id: string): Promise<Post | null> {
  const creds = credentials();
  if (!creds) return null;
  try {
    const page = await notion<NotionPage>(`/pages/${id}`, creds.token);
    return isPublic(page) ? toPost(page) : null;
  } catch {
    return null;
  }
}

/** A Notion id written with or without dashes, or null for anything else. */
export function normaliseId(raw: string): string | null {
  const hex = raw.replace(/-/g, '').toLowerCase();
  if (!/^[0-9a-f]{32}$/.test(hex)) return null;
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
