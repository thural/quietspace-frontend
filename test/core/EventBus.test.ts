/**
 * @jest-environment jsdom
 */
import { jest } from '@jest/globals';
import { EVENT, emit, on, once } from '@/core/EventBus';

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

    it('should be frozen (immutable)', () => {
      expect(Object.isFrozen(EVENT)).toBe(true);
    });
  });
});
