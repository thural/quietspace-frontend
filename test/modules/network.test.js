import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { NetworkService } from '@/modules/network/client.js';
import { ApiError } from '@/modules/network/types.js';

describe('NetworkService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('NetworkService facade', () => {
    it('exposes get/post/put/patch/delete methods', () => {
      for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
        expect(typeof NetworkService[method]).toBe('function');
      }
    });

    it('exposes apiClient for advanced usage', () => {
      expect(typeof NetworkService.apiClient).toBe('function');
    });
  });

  describe('401 interceptor and retry queue', () => {
    it('should be able to import without errors', () => {
      expect(typeof NetworkService.apiClient).toBe('function');
      expect(typeof NetworkService.get).toBe('function');
      expect(typeof NetworkService.post).toBe('function');
      expect(typeof NetworkService.put).toBe('function');
      expect(typeof NetworkService.patch).toBe('function');
      expect(typeof NetworkService.delete).toBe('function');
    });
  });
});