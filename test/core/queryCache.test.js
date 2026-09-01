import { jest } from '@jest/globals';
jest.useFakeTimers();

import {
  getQueryData,
  setQueryData,
  removeQueryData,
  invalidateQueries,
  getCacheSize,
  clearQueryCache
} from '@/core/queryCache';

beforeEach(() => {
  clearQueryCache();
});

describe('queryCache', () => {
  describe('setQueryData / getQueryData', () => {
    it('should store and retrieve data', () => {
      setQueryData(['users', 1], { name: 'Alice' });
      expect(getQueryData(['users', 1])).toEqual({ name: 'Alice' });
    });

    it('should return undefined for missing keys', () => {
      expect(getQueryData(['nonexistent'])).toBeUndefined();
    });

    it('should overwrite existing data', () => {
      setQueryData(['key'], 'old');
      setQueryData(['key'], 'new');
      expect(getQueryData(['key'])).toBe('new');
    });

    it('should handle complex query keys', () => {
      setQueryData(['users', { id: 1, filter: 'active' }], 'data');
      expect(getQueryData(['users', { id: 1, filter: 'active' }])).toBe('data');
    });

    it('should sort object keys for stable keys', () => {
      setQueryData(['users', { b: 2, a: 1 }], 'data');
      expect(getQueryData(['users', { a: 1, b: 2 }])).toBe('data');
    });
  });

  describe('TTL', () => {
    it('should return data before TTL expires', () => {
      setQueryData(['key'], 'value', { ttl: 1000 });
      expect(getQueryData(['key'])).toBe('value');
    });

    it('should return undefined after TTL expires', () => {
      setQueryData(['key'], 'value', { ttl: 1 });
      // Simulate time passing
      jest.advanceTimersByTime(10);
      expect(getQueryData(['key'])).toBeUndefined();
    });

    it('should not expire with Infinity TTL', () => {
      setQueryData(['key'], 'value', { ttl: Infinity });
      jest.advanceTimersByTime(999999);
      expect(getQueryData(['key'])).toBe('value');
    });
  });

  describe('removeQueryData', () => {
    it('should remove a specific key', () => {
      setQueryData(['a'], 1);
      setQueryData(['b'], 2);
      removeQueryData(['a']);
      expect(getQueryData(['a'])).toBeUndefined();
      expect(getQueryData(['b'])).toBe(2);
    });
  });

  describe('invalidateQueries', () => {
    it('should remove all keys matching a prefix', () => {
      setQueryData(['users', 1], 'a');
      setQueryData(['users', 2], 'b');
      setQueryData(['posts', 1], 'c');
      invalidateQueries(['users']);
      expect(getQueryData(['users', 1])).toBeUndefined();
      expect(getQueryData(['users', 2])).toBeUndefined();
      expect(getQueryData(['posts', 1])).toBe('c');
    });
  });

  describe('getCacheSize', () => {
    it('should return current cache size', () => {
      expect(getCacheSize()).toBe(0);
      setQueryData(['a'], 1);
      setQueryData(['b'], 2);
      expect(getCacheSize()).toBe(2);
      removeQueryData(['a']);
      expect(getCacheSize()).toBe(1);
    });
  });

  describe('clearQueryCache', () => {
    it('should clear all entries', () => {
      setQueryData(['a'], 1);
      setQueryData(['b'], 2);
      clearQueryCache();
      expect(getCacheSize()).toBe(0);
      expect(getQueryData(['a'])).toBeUndefined();
    });
  });

  describe('LRU eviction', () => {
    it('should evict oldest entries when exceeding max size', () => {
      for (let i = 0; i < 501; i++) {
        setQueryData(['item', i], i);
      }
      expect(getCacheSize()).toBeLessThanOrEqual(500);
    });
  });
});
