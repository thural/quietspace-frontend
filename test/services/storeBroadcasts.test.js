import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { useAuthStore } from '@/services/store/zustand.js';
import { on, EVENT } from '@/core/EventBus';

describe('zustand store EventBus broadcasts', () => {
  it('setAuthData broadcasts USER_LOGIN', () => {
    const received = [];
    const unsub = on(EVENT.USER_LOGIN, (e) => received.push(e.detail));

    useAuthStore.setAuthData({ id: 'u1', accessToken: 't' });

    expect(received.length).toBe(1);
    expect(received[0].user).toEqual({ id: 'u1', accessToken: 't' });

    unsub();
  });
});
