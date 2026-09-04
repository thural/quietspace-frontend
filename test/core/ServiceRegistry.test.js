import { describe, it, expect, beforeEach } from '@jest/globals';

const { ServiceRegistry } = await import('@/core/ServiceRegistry.js');

describe('ServiceRegistry', () => {
  beforeEach(() => {
    ServiceRegistry.clear();
  });

  describe('register', () => {
    it('registers a service by name', () => {
      const svc = { getPosts: () => [] };
      ServiceRegistry.register('feed', svc);

      expect(ServiceRegistry.get('feed')).toBe(svc);
    });

    it('overwrites a previously registered service', () => {
      const v1 = { version: 1 };
      const v2 = { version: 2 };

      ServiceRegistry.register('feed', v1);
      ServiceRegistry.register('feed', v2);

      expect(ServiceRegistry.get('feed')).toBe(v2);
    });
  });

  describe('get', () => {
    it('returns the registered service', () => {
      const svc = { test: true };
      ServiceRegistry.register('test', svc);

      expect(ServiceRegistry.get('test')).toBe(svc);
    });

    it('throws error for unregistered service', () => {
      expect(() => ServiceRegistry.get('nonexistent'))
        .toThrow('Service "nonexistent" not registered');
    });
  });

  describe('has', () => {
    it('returns true for registered service', () => {
      ServiceRegistry.register('feed', {});
      expect(ServiceRegistry.has('feed')).toBe(true);
    });

    it('returns false for unregistered service', () => {
      expect(ServiceRegistry.has('nonexistent')).toBe(false);
    });
  });

  describe('getAll', () => {
    it('returns empty object when no services registered', () => {
      expect(ServiceRegistry.getAll()).toEqual({});
    });

    it('returns all registered services as object', () => {
      const feed = { name: 'feed' };
      const chat = { name: 'chat' };

      ServiceRegistry.register('feed', feed);
      ServiceRegistry.register('chat', chat);

      const all = ServiceRegistry.getAll();
      expect(all).toEqual({ feed, chat });
    });
  });

  describe('clear', () => {
    it('removes all registered services', () => {
      ServiceRegistry.register('a', {});
      ServiceRegistry.register('b', {});

      ServiceRegistry.clear();

      expect(ServiceRegistry.getAll()).toEqual({});
    });

    it('makes get() throw for previously registered services', () => {
      ServiceRegistry.register('feed', {});

      ServiceRegistry.clear();

      expect(() => ServiceRegistry.get('feed')).toThrow('Service "feed" not registered');
    });
  });

  describe('singleton behavior', () => {
    it('is the same instance across imports', async () => {
      const mod1 = await import('@/core/ServiceRegistry.js');
      const mod2 = await import('@/core/ServiceRegistry.js');

      expect(mod1.ServiceRegistry).toBe(mod2.ServiceRegistry);
    });
  });
});
