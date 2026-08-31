import { jest } from '@jest/globals';
import { createSignal, createComputed } from '@/core/Signal';

describe('Signal', () => {
  describe('createSignal', () => {
    it('should initialize with the given value', () => {
      const sig = createSignal(42);
      expect(sig.read()).toBe(42);
    });

    it('should update value on write', () => {
      const sig = createSignal('hello');
      sig.write('world');
      expect(sig.read()).toBe('world');
    });

    it('should notify subscribers on write', () => {
      const sig = createSignal(0);
      const fn = jest.fn();
      sig.subscribe(fn);
      sig.write(1);
      expect(fn).toHaveBeenCalledWith(1);
    });

    it('should not notify subscribers if value is unchanged', () => {
      const sig = createSignal(5);
      const fn = jest.fn();
      sig.subscribe(fn);
      sig.write(5);
      expect(fn).not.toHaveBeenCalled();
    });

    it('should support multiple subscribers', () => {
      const sig = createSignal(0);
      const fn1 = jest.fn();
      const fn2 = jest.fn();
      sig.subscribe(fn1);
      sig.subscribe(fn2);
      sig.write(10);
      expect(fn1).toHaveBeenCalledWith(10);
      expect(fn2).toHaveBeenCalledWith(10);
    });

    it('should unsubscribe correctly', () => {
      const sig = createSignal(0);
      const fn = jest.fn();
      const unsub = sig.subscribe(fn);
      unsub();
      sig.write(1);
      expect(fn).not.toHaveBeenCalled();
    });

    it('should handle object values', () => {
      const sig = createSignal({ a: 1 });
      expect(sig.read()).toEqual({ a: 1 });
      const newObj = { a: 2 };
      sig.write(newObj);
      expect(sig.read()).toBe(newObj);
    });

    it('should notify subscribers in order of subscription', () => {
      const sig = createSignal(0);
      const order = [];
      sig.subscribe(() => order.push('first'));
      sig.subscribe(() => order.push('second'));
      sig.subscribe(() => order.push('third'));
      sig.write(1);
      expect(order).toEqual(['first', 'second', 'third']);
    });
  });

  describe('createComputed', () => {
    it('should compute initial value on first read', () => {
      const sig = createSignal(2);
      const computed = createComputed(() => sig.read() * 3, [sig]);
      expect(computed.read()).toBe(6);
    });

    it('should recompute when dependency changes', () => {
      const sig = createSignal(2);
      const computed = createComputed(() => sig.read() * 3, [sig]);
      expect(computed.read()).toBe(6);
      sig.write(5);
      expect(computed.read()).toBe(15);
    });

    it('should not recompute until read is called', () => {
      const sig = createSignal(1);
      const fn = jest.fn(() => sig.read() * 2);
      const computed = createComputed(fn, [sig]);
      expect(fn).not.toHaveBeenCalled();
      computed.read();
      expect(fn).toHaveBeenCalledTimes(1);
      sig.write(2);
      expect(fn).toHaveBeenCalledTimes(1);
      computed.read();
      expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should support multiple dependencies', () => {
      const a = createSignal(1);
      const b = createSignal(2);
      const computed = createComputed(() => a.read() + b.read(), [a, b]);
      expect(computed.read()).toBe(3);
      a.write(10);
      expect(computed.read()).toBe(12);
      b.write(20);
      expect(computed.read()).toBe(30);
    });

    it('should cache value when no dependencies change', () => {
      const sig = createSignal(1);
      let callCount = 0;
      const computed = createComputed(() => { callCount++; return sig.read(); }, [sig]);
      computed.read();
      computed.read();
      computed.read();
      expect(callCount).toBe(1);
    });
  });
});
