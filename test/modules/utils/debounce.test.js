import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import { createDebounce } from '@/modules/utils/debounce.js';

describe('createDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('invoke', () => {
    it('delays function execution by wait ms', () => {
      const func = jest.fn();
      const { invoke } = createDebounce(func, 100);

      invoke();

      expect(func).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);

      expect(func).toHaveBeenCalledTimes(1);
    });

    it('forwards arguments to the function', () => {
      const func = jest.fn();
      const { invoke } = createDebounce(func, 100);

      invoke('arg1', 'arg2');

      jest.advanceTimersByTime(100);

      expect(func).toHaveBeenCalledWith('arg1', 'arg2');
    });

    it('multiple rapid invocations only execute once', () => {
      const func = jest.fn();
      const { invoke } = createDebounce(func, 100);

      invoke();
      invoke();
      invoke();

      jest.advanceTimersByTime(100);

      expect(func).toHaveBeenCalledTimes(1);
    });

    it('resets timer on each invocation', () => {
      const func = jest.fn();
      const { invoke } = createDebounce(func, 100);

      invoke();
      jest.advanceTimersByTime(50);
      invoke();
      jest.advanceTimersByTime(50);

      expect(func).not.toHaveBeenCalled();

      jest.advanceTimersByTime(50);

      expect(func).toHaveBeenCalledTimes(1);
    });
  });

  describe('cancel', () => {
    it('prevents pending invocation', () => {
      const func = jest.fn();
      const { invoke, cancel } = createDebounce(func, 100);

      invoke();
      cancel();

      jest.advanceTimersByTime(100);

      expect(func).not.toHaveBeenCalled();
    });

    it('does not throw when no pending invocation', () => {
      const func = jest.fn();
      const { cancel } = createDebounce(func, 100);

      expect(() => cancel()).not.toThrow();
    });
  });
});
