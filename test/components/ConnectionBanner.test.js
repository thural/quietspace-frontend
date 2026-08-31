import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { createConnectionBanner } from '@/components/shared/ConnectionBanner.js';
import { emit, EVENT } from '@/core/EventBus';

describe('ConnectionBanner', () => {
  let banner;
  let el;

  beforeEach(() => {
    banner = createConnectionBanner();
    el = banner.mount(document.body);
  });

  afterEach(() => {
    banner.destroy();
    el.remove();
  });

  it('is hidden while connected', () => {
    expect(el.classList.contains('connection-banner--connected')).toBe(true);
    expect(el.style.display).toBe('none');
  });

  it('shows on STOMP_DISCONNECTED', () => {
    emit(EVENT.STOMP_DISCONNECTED, { reason: 'network' });
    expect(el.classList.contains('connection-banner--disconnected')).toBe(true);
    expect(el.style.display).not.toBe('none');
  });

  it('shows retry countdown on STOMP_RECONNECTING', () => {
    emit(EVENT.STOMP_RECONNECTING, { delay: 2000, attempt: 3 });
    expect(el.classList.contains('connection-banner--reconnecting')).toBe(true);
    expect(el.textContent).toContain('attempt 3');
  });

  it('hides again on STOMP_CONNECTED', () => {
    emit(EVENT.STOMP_DISCONNECTED, { reason: 'network' });
    emit(EVENT.STOMP_CONNECTED, { timestamp: Date.now() });
    expect(el.classList.contains('connection-banner--connected')).toBe(true);
    expect(el.style.display).toBe('none');
  });

  it('shows signed-out message on USER_LOGOUT', () => {
    emit(EVENT.USER_LOGOUT, { timestamp: Date.now() });
    expect(el.classList.contains('connection-banner--disconnected')).toBe(true);
    expect(el.textContent).toContain('Signed out');
  });
});
