import { describe, it, expect } from '@jest/globals';
import { EVENT, emit, on, once, getAllEvents, registerEvent } from '@/core/EventBus';

describe('EventBus adoption', () => {
  it('exposes emit/on/once helpers as functions', () => {
    expect(typeof emit).toBe('function');
    expect(typeof on).toBe('function');
    expect(typeof once).toBe('function');
  });

  it('registers all built-in domain lifecycle events', () => {
    expect(EVENT.USER_LOGIN).toBeDefined();
    expect(EVENT.USER_LOGOUT).toBeDefined();
    expect(EVENT.POST_CREATED).toBeDefined();
    expect(EVENT.POST_UPDATED).toBeDefined();
    expect(EVENT.POST_DELETED).toBeDefined();
    expect(EVENT.COMMENT_CREATED).toBeDefined();
    expect(EVENT.COMMENT_DELETED).toBeDefined();
    expect(EVENT.CHAT_MESSAGE_RECEIVED).toBeDefined();
    expect(EVENT.NOTIFICATION_RECEIVED).toBeDefined();
    expect(EVENT.USER_FOLLOWED).toBeDefined();
    expect(EVENT.USER_UNFOLLOWED).toBeDefined();
    expect(EVENT.ROUTE_NAVIGATE).toBeDefined();
    expect(EVENT.STOMP_CONNECTED).toBeDefined();
  });

  it('exposes more than 20 event constants', () => {
    const eventNames = Object.values(getAllEvents());
    expect(eventNames.length).toBeGreaterThan(20);
  });

  it('supports registering a new event at runtime', () => {
    registerEvent('TEST_EVENT', 'app:test:event');
    expect(getAllEvents().TEST_EVENT).toBe('app:test:event');
  });
});
