import { describe, it, expect } from '@jest/globals';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('index.html PWA meta tags', () => {
  let html;

  beforeAll(() => {
    const htmlPath = join(process.cwd(), 'public', 'index.html');
    html = readFileSync(htmlPath, 'utf-8');
  });

  it('contains manifest link', () => {
    expect(html).toContain('<link rel="manifest" href="/manifest.json"');
  });

  it('contains theme-color meta tag', () => {
    expect(html).toContain('<meta name="theme-color"');
  });

  it('contains apple-touch-icon link', () => {
    expect(html).toContain('<link rel="apple-touch-icon"');
  });
});
