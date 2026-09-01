import { describe, it, expect } from '@jest/globals';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('PWA Manifest', () => {
  let manifest;

  beforeAll(() => {
    const manifestPath = join(process.cwd(), 'public', 'manifest.json');
    manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'));
  });

  it('has required fields', () => {
    expect(manifest.name).toBeDefined();
    expect(manifest.short_name).toBeDefined();
    expect(manifest.start_url).toBeDefined();
    expect(manifest.display).toBeDefined();
    expect(manifest.icons).toBeDefined();
  });

  it('has valid display mode', () => {
    expect(['standalone', 'fullscreen', 'minimal-ui']).toContain(manifest.display);
  });

  it('has at least one icon', () => {
    expect(Array.isArray(manifest.icons)).toBe(true);
    expect(manifest.icons.length).toBeGreaterThan(0);
  });

  it('icons have required properties', () => {
    for (const icon of manifest.icons) {
      expect(icon.src).toBeDefined();
      expect(icon.sizes).toBeDefined();
      expect(icon.type).toBeDefined();
    }
  });

  it('has theme color', () => {
    expect(manifest.theme_color).toBeDefined();
  });

  it('has background color', () => {
    expect(manifest.background_color).toBeDefined();
  });
});
