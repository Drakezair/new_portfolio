import {
  buildFilter,
  coverUrl,
  isPublic,
  normaliseId,
  type NotionPage,
  toPost,
} from './notion';

const page: NotionPage = {
  id: '48219635-089a-4552-93bc-838557776da0',
  created_time: '2023-05-02T10:00:00.000Z',
  cover: { type: 'file', file: { url: 'https://files.example/cover.png' } },
  properties: {
    Name: {
      title: [
        { plain_text: 'ReactJS Signals: ' },
        { plain_text: 'lo que necesitas saber' },
      ],
    },
    Description: { rich_text: [{ plain_text: 'Una guía corta.' }] },
    Tags: { multi_select: [{ name: 'ReactJs' }, { name: 'New' }] },
    Created: { created_time: '2023-05-01T09:00:00.000Z' },
    status: { status: { name: 'Public' } },
  },
};

describe('toPost', () => {
  it('maps a complete row', () => {
    expect(toPost(page)).toEqual({
      id: page.id,
      title: 'ReactJS Signals: lo que necesitas saber',
      description: 'Una guía corta.',
      image: 'https://files.example/cover.png',
      tags: ['ReactJs', 'New'],
      created: '2023-05-01T09:00:00.000Z',
    });
  });

  it('keeps a row with no description, cover or tags (this used to empty the whole list)', () => {
    const post = toPost({
      id: 'x',
      properties: {
        Name: { title: [{ plain_text: 'Draft' }] },
        Description: { rich_text: [] },
      },
    });
    expect(post).toMatchObject({
      title: 'Draft',
      description: '',
      image: null,
      tags: [],
    });
  });

  it('names an untitled row', () => {
    expect(toPost({ id: 'y' }).title).toBe('Untitled');
  });
});

describe('coverUrl', () => {
  it('reads external covers', () => {
    expect(
      coverUrl({
        type: 'external',
        external: { url: 'https://a.example/i.jpg' },
      }),
    ).toBe('https://a.example/i.jpg');
  });
  it('returns null without a cover', () => {
    expect(coverUrl(null)).toBeNull();
    expect(coverUrl({ type: 'file' })).toBeNull();
  });
});

describe('isPublic', () => {
  it('only lets public posts through', () => {
    expect(isPublic(page)).toBe(true);
    expect(
      isPublic({
        id: 'd',
        properties: { status: { status: { name: 'Draft' } } },
      }),
    ).toBe(false);
    expect(isPublic({ id: 'e' })).toBe(false);
  });
});

describe('buildFilter', () => {
  it('always filters to public posts', () => {
    expect(buildFilter({})).toEqual({
      and: [{ property: 'status', status: { equals: 'Public' } }],
    });
  });
  it('adds the title words and one tag, trimmed', () => {
    expect(buildFilter({ q: '  solid ', tag: 'Nodejs' })).toEqual({
      and: [
        { property: 'status', status: { equals: 'Public' } },
        { property: 'Name', title: { contains: 'solid' } },
        { property: 'Tags', multi_select: { contains: 'Nodejs' } },
      ],
    });
  });
  it('ignores blank search words', () => {
    expect(buildFilter({ q: '   ' })).toEqual(buildFilter({}));
  });
});

describe('normaliseId', () => {
  it('accepts ids with or without dashes', () => {
    expect(normaliseId('48219635089a455293bc838557776da0')).toBe(page.id);
    expect(normaliseId(page.id.toUpperCase())).toBe(page.id);
  });
  it('rejects anything else', () => {
    expect(normaliseId('../etc/passwd')).toBeNull();
    expect(normaliseId('123')).toBeNull();
  });
});
