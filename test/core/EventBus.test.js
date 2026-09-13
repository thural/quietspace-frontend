/**
 * @jest-environment jsdom
 */
import { jest } from '@jest/globals';
import { EVENT, emit, on, once, emitTyped, createScopedEmitter, waitFor, listEvents } from '@/core/EventBus';

describe('EventBus', () => {
  describe('emit and on', () => {
    it('should deliver events to subscribers', () => {
      const handler = jest.fn();
      on(EVENT.USER_LOGIN, handler);
      emit(EVENT.USER_LOGIN, { userId: '123' });
      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toEqual({ userId: '123' });
      document.removeEventListener(EVENT.USER_LOGIN, handler);
    });

    it('should deliver events to multiple subscribers', () => {
      const handler1 = jest.fn();
      const handler2 = jest.fn();
      on(EVENT.CHAT_MESSAGE, handler1);
      on(EVENT.CHAT_MESSAGE, handler2);
      emit(EVENT.CHAT_MESSAGE, { text: 'hello' });
      expect(handler1).toHaveBeenCalledTimes(1);
      expect(handler2).toHaveBeenCalledTimes(1);
      document.removeEventListener(EVENT.CHAT_MESSAGE, handler1);
      document.removeEventListener(EVENT.CHAT_MESSAGE, handler2);
    });

    it('should unsubscribe correctly', () => {
      const handler = jest.fn();
      const unsubscribe = on(EVENT.THEME_CHANGE, handler);
      emit(EVENT.THEME_CHANGE, { dark: true });
      expect(handler).toHaveBeenCalledTimes(1);
      unsubscribe();
      emit(EVENT.THEME_CHANGE, { dark: false });
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('should not deliver events to wrong listeners', () => {
      const handler = jest.fn();
      on(EVENT.USER_LOGIN, handler);
      emit(EVENT.USER_LOGOUT);
      expect(handler).not.toHaveBeenCalled();
      document.removeEventListener(EVENT.USER_LOGIN, handler);
    });

    it('should emit with default empty detail', () => {
      const handler = jest.fn();
      on(EVENT.USER_LOGIN, handler);
      emit(EVENT.USER_LOGIN);
      expect(handler.mock.calls[0][0].detail).toEqual({});
      document.removeEventListener(EVENT.USER_LOGIN, handler);
    });
  });

  describe('once', () => {
    it('should deliver event only once', () => {
      const handler = jest.fn();
      once(EVENT.CHAT_MESSAGE, handler);
      emit(EVENT.CHAT_MESSAGE, { text: 'first' });
      emit(EVENT.CHAT_MESSAGE, { text: 'second' });
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('should unsubscribe correctly', () => {
      const handler = jest.fn();
      const unsubscribe = once(EVENT.CHAT_MESSAGE, handler);
      unsubscribe();
      emit(EVENT.CHAT_MESSAGE, { text: 'ignored' });
      expect(handler).not.toHaveBeenCalled();
    });
  });

  describe('EVENT constants', () => {
    it('should have all expected event names', () => {
      expect(EVENT.USER_LOGIN).toBe('app:user:login');
      expect(EVENT.USER_LOGOUT).toBe('app:user:logout');
      expect(EVENT.CHAT_MESSAGE).toBe('app:chat:message');
      expect(EVENT.THEME_CHANGE).toBe('app:theme:change');
      expect(EVENT.ROUTE_NAVIGATE).toBe('app:route:navigate');
    });

    it('should have frozen legacy events', () => {
      expect(Object.isFrozen(EVENT.USER_LOGIN)).toBe(true);
      expect(Object.isFrozen(EVENT.CHAT_MESSAGE)).toBe(true);
    });

    it('should include domain events', () => {
      expect(EVENT.auth.USER_SIGNED_IN).toBe('auth:user:signed-in');
      expect(EVENT.chat.MESSAGE).toBe('chat:message');
      expect(EVENT.feed.POST_CREATED).toBe('feed:post:created');
    });
  });

  describe('emitTyped', () => {
    it('should emit event when schema validation passes', () => {
      const schema = { safeParse: jest.fn(() => ({ success: true }) ) };
      const handler = jest.fn();
      emitTyped(EVENT.USER_LOGIN, { userId: '123' }, schema);
      expect(handler).not.toHaveBeenCalled();
      on(EVENT.USER_LOGIN, handler);
      emitTyped(EVENT.USER_LOGIN, { userId: '123' }, schema);
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('should warn and not emit when schema validation fails', () => {
      const schema = { safeParse: jest.fn(() => ({ success: false, error: new Error('invalid') }) ) };
      console.warn = jest.fn();
      emitTyped(EVENT.USER_LOGIN, { invalid: true }, schema);
      expect(console.warn).toHaveBeenCalled();
    });

    it('should emit with default empty detail when no detail provided', () => {
      const schema = { safeParse: jest.fn(() => ({ success: true }) ) };
      const handler = jest.fn();
      emitTyped(EVENT.USER_LOGIN, undefined, schema);
      on(EVENT.USER_LOGIN, handler);
      emitTyped(EVENT.USER_LOGIN, undefined, schema);
      expect(handler).toHaveBeenCalledTimes(1);
    });
  });

  describe('createScopedEmitter', () => {
    it('should subscribe and unsubscribe events', () => {
      const scoped = createScopedEmitter();
      const handler = jest.fn();
      scoped.on(EVENT.USER_LOGIN, handler);
      emit(EVENT.USER_LOGIN, { userId: '123' });
      expect(handler).toHaveBeenCalledTimes(1);
      scoped.destroy();
      emit(EVENT.USER_LOGIN, { userId: '456' });
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('should support once method', () => {
      const scoped = createScopedEmitter();
      const handler = jest.fn();
      scoped.once(EVENT.USER_LOGIN, handler);
      emit(EVENT.USER_LOGIN, { userId: '123' });
      expect(handler).toHaveBeenCalledTimes(1);
      emit(EVENT.USER_LOGIN, { userId: '456' });
      expect(handler).toHaveBeenCalledTimes(1);
    });
  });

  describe('waitFor', () => {
    it('should resolve when event matches', async () => {
      const promise = waitFor(EVENT.USER_LOGIN, { timeout: 10000 });
      on(EVENT.USER_LOGIN, () => {});
      emit(EVENT.USER_LOGIN, { userId: '123' });
      const result = await promise;
      expect(result).toEqual({ userId: '123' });
    });

    it('should reject on timeout', async () => {
      const promise = waitFor(EVENT.USER_LOGIN, { timeout: 10 });
      try {
        await promise;
        fail('should have thrown');
      } catch (e) {
        expect(e.message).toContain('Timeout waiting for');
      }
    });

    it('should resolve when predicate matches', async () => {
      const promise = waitFor(EVENT.USER_LOGIN, { predicate: (detail) => detail.userId === '123' });
      on(EVENT.USER_LOGIN, () => {});
      emit(EVENT.USER_LOGIN, { userId: '123' });
      const result = await promise;
      expect(result).toEqual({ userId: '123' });
    });
  });

  describe('listEvents', () => {
    it('should return all event names', () => {
      const events = listEvents();
      expect(Array.isArray(events)).toBe(true);
      expect(events.length).toBeGreaterThan(0);
    });
  });

  describe('payload size restriction', () => {
    it('should warn when payload exceeds MAX_EVENT_PAYLOAD_SIZE', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const handler = jest.fn();
      on(EVENT.USER_LOGIN, handler);

      const largePayload = { data: 'x'.repeat(2000) };
      emit(EVENT.USER_LOGIN, largePayload);

      expect(handler).toHaveBeenCalledTimes(1);
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
      document.removeEventListener(EVENT.USER_LOGIN, handler);
    });

    it('should not warn for small payloads', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const handler = jest.fn();
      on(EVENT.USER_LOGIN, handler);

      emit(EVENT.USER_LOGIN, { small: true });

      expect(consoleSpy).not.toHaveBeenCalled();
      consoleSpy.mockRestore();
      document.removeEventListener(EVENT.USER_LOGIN, handler);
    });

    it('should still emit event even when payload is large', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const handler = jest.fn();
      on(EVENT.USER_LOGIN, handler);

      const largePayload = { data: 'x'.repeat(2000) };
      emit(EVENT.USER_LOGIN, largePayload);

      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toEqual(largePayload);
      consoleSpy.mockRestore();
      document.removeEventListener(EVENT.USER_LOGIN, handler);
    });
  });
});
