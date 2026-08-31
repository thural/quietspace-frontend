import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { createDebounce } from '@/services/hook/search/debounceService.js';

describe('createDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should delay function execution', () => {
    const fn = jest.fn();
    const debounced = createDebounce(fn, 300);

    debounced.invoke('arg1');
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledWith('arg1');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should reset timer on subsequent calls', () => {
    const fn = jest.fn();
    const debounced = createDebounce(fn, 300);

    debounced.invoke('first');
    jest.advanceTimersByTime(100);
    debounced.invoke('second');
    jest.advanceTimersByTime(100);
    debounced.invoke('third');
    jest.advanceTimersByTime(300);

    expect(fn).toHaveBeenCalledWith('third');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should pass multiple arguments', () => {
    const fn = jest.fn();
    const debounced = createDebounce(fn, 100);

    debounced.invoke('a', 'b', 'c');
    jest.advanceTimersByTime(100);

    expect(fn).toHaveBeenCalledWith('a', 'b', 'c');
  });

  it('should cancel pending invocation', () => {
    const fn = jest.fn();
    const debounced = createDebounce(fn, 300);

    debounced.invoke('arg');
    debounced.cancel();
    jest.advanceTimersByTime(300);

    expect(fn).not.toHaveBeenCalled();
  });

  it('should do nothing on cancel when no pending invocation', () => {
    const fn = jest.fn();
    const debounced = createDebounce(fn, 300);

    debounced.cancel();
    jest.advanceTimersByTime(300);

    expect(fn).not.toHaveBeenCalled();
  });

  it('should invoke after cancel and new invoke', () => {
    const fn = jest.fn();
    const debounced = createDebounce(fn, 300);

    debounced.invoke('first');
    debounced.cancel();
    debounced.invoke('second');
    jest.advanceTimersByTime(300);

    expect(fn).toHaveBeenCalledWith('second');
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
