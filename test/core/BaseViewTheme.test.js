import { describe, it, expect, beforeEach } from '@jest/globals';
import { BaseView } from '@/core/BaseView';
import { emit, EVENT } from '@/core/EventBus';

describe('BaseView global theme application', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
  });

  it('applies data-theme to the document root on THEME_CHANGE', () => {
    emit(EVENT.THEME_CHANGE, { theme: 'dark' });
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    emit(EVENT.THEME_CHANGE, { theme: 'light' });
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });
});
