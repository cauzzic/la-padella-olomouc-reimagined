import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { RESERVATION_URL } from '@/lib/reservations';

// The reservation system the site must send guests to. Change the address in src/lib/reservations.ts only.
const CHOICE_BOOKING = 'https://lapadellaolomouc.choiceqr.com/delivery/booking';
const ROOT = path.resolve(process.cwd(), 'src');
const BUTTON_FILES = [
  'components/restaurant/shell.tsx',
  'components/restaurant/common.tsx',
  'routes/index.tsx',
  'routes/kontakt.tsx',
  'routes/rezervace.tsx',
];
const read = (rel: string) => readFileSync(path.join(ROOT, rel), 'utf8');
const sourceFiles = () =>
  readdirSync(ROOT, { recursive: true })
    .map(String)
    .filter(f => /\.tsx?$/.test(f) && !f.endsWith('routeTree.gen.ts') && !f.startsWith('test/'))
    .map(f => path.join(ROOT, f));

describe('reservation links', () => {
  it('sends guests to the Choice booking page', () => {
    expect(RESERVATION_URL).toBe(CHOICE_BOOKING);
  });

  it('renders every reservation button as that address', () => {
    for (const file of BUTTON_FILES) {
      const src = read(file);
      expect(src, file).toContain('href={RESERVATION_URL}');
      expect(src, file).not.toContain('to="/rezervace"');
    }
  });

  it('opens the booking page in the same tab', () => {
    for (const file of BUTTON_FILES) {
      for (const tag of read(file).match(/<a href=\{RESERVATION_URL\}[^>]*>/g) ?? []) {
        expect(tag, `${file}: ${tag}`).not.toContain('target');
      }
    }
  });

  it('keeps no trace of the previous reservation system', () => {
    for (const file of sourceFiles()) {
      const src = readFileSync(file, 'utf8');
      expect(src, path.relative(ROOT, file)).not.toMatch(/dish\.co|hydra-|_hors/);
    }
  });
});

describe('order link', () => {
  it('sends guests to the Choice ordering page in the same tab', async () => {
    const { ORDER_URL } = await import('@/lib/reservations');
    expect(ORDER_URL).toBe('https://lapadellaolomouc.choiceqr.com/delivery/section:pizza/pizza');
    const src = read('routes/index.tsx');
    expect(src).toContain('<a href={ORDER_URL}>Objednat');
    expect(src).not.toContain('hd.digital');
  });
});
