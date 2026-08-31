import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { createNotificationBadge } from '@/components/shared/NotificationBadge.js';
import { emit, EVENT } from '@/core/EventBus';

describe('NotificationBadge', () => {
  let badge;
  let el;

  beforeEach(() => {
    badge = createNotificationBadge();
    el = badge.mount(document.body);
  });

  afterEach(() => {
    badge.destroy();
    el.remove();
  });

  it('is hidden initially', () => {
    expect(el.style.display).toBe('none');
  });

  it('appears and increments on NOTIFICATION_RECEIVED', () => {
    emit(EVENT.NOTIFICATION_RECEIVED, { notification: {} });
    emit(EVENT.NOTIFICATION_RECEIVED, { notification: {} });
    expect(el.style.display).not.toBe('none');
    expect(el.textContent).toBe('2');
  });

  it('decrements on NOTIFICATION_READ', () => {
    emit(EVENT.NOTIFICATION_RECEIVED, { notification: {} });
    emit(EVENT.NOTIFICATION_RECEIVED, { notification: {} });
    emit(EVENT.NOTIFICATION_READ, { notification: {} });
    expect(el.textContent).toBe('1');
  });

  it('resets on USER_LOGOUT', () => {
    emit(EVENT.NOTIFICATION_RECEIVED, { notification: {} });
    emit(EVENT.USER_LOGOUT, { timestamp: Date.now() });
    expect(el.style.display).toBe('none');
    expect(el.textContent).toBe('0');
  });

  it('caps the display at 99+', () => {
    for (let i = 0; i < 150; i++) emit(EVENT.NOTIFICATION_RECEIVED, { notification: {} });
    expect(el.textContent).toBe('99+');
  });
});
