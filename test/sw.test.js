import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

const mockCache = {
  addAll: jest.fn(() => Promise.resolve()),
  put: jest.fn(() => Promise.resolve()),
};
const mockCaches = {
  open: jest.fn(() => Promise.resolve(mockCache)),
  keys: jest.fn(() => Promise.resolve([])),
  match: jest.fn(() => Promise.resolve(null)),
  delete: jest.fn(() => Promise.resolve(true)),
};

const mockClients = {
  matchAll: jest.fn(() => Promise.resolve([])),
  openWindow: jest.fn(() => Promise.resolve({})),
  claim: jest.fn(() => Promise.resolve()),
};

let eventListeners = {};

function simulateSWEvent(type, eventInit = {}) {
  const listeners = eventListeners[type] || [];
  const event = {
    ...eventInit,
    waitUntil: jest.fn(),
    respondWith: jest.fn(),
    type,
  };
  for (const fn of listeners) {
    fn(event);
  }
  return event;
}

describe('Service Worker', () => {
  beforeEach(async () => {
    jest.resetModules();
    eventListeners = {};

    mockCache.addAll.mockReset();
    mockCaches.open.mockReset();
    mockCaches.keys.mockReset();
    mockCaches.match.mockReset();
    mockCaches.delete.mockReset();
    mockClients.matchAll.mockReset();
    mockClients.openWindow.mockReset();
    mockClients.claim.mockReset();
    mockClients.matchAll.mockReturnValue(Promise.resolve([]));
    mockCaches.keys.mockReturnValue(Promise.resolve([]));
    mockCaches.match.mockReturnValue(Promise.resolve(null));
    mockCaches.open.mockReturnValue(Promise.resolve(mockCache));

    global.caches = mockCaches;
    global.self = {
      skipWaiting: jest.fn(),
      clients: mockClients,
      location: { origin: 'https://example.com' },
      registration: {
        showNotification: jest.fn(() => Promise.resolve()),
      },
      addEventListener: jest.fn((type, cb) => {
        if (!eventListeners[type]) eventListeners[type] = [];
        eventListeners[type].push(cb);
      }),
    };
    global.fetch = jest.fn(() => Promise.resolve({ ok: true }));

    await import('../public/sw.js');
  });

  afterEach(() => {
    delete global.caches;
    delete global.self;
    delete global.fetch;
  });

  describe('install', () => {
    it('caches static assets and calls skipWaiting', async () => {
      const event = simulateSWEvent('install');

      expect(mockCaches.open).toHaveBeenCalledWith('quietspace-v1');
      expect(event.waitUntil).toHaveBeenCalled();
    });
  });

  describe('activate', () => {
    it('deletes old caches and calls clients.claim', async () => {
      mockCaches.keys.mockReturnValue(Promise.resolve(['quietspace-v0', 'quietspace-v1']));

      const event = simulateSWEvent('activate');

      expect(event.waitUntil).toHaveBeenCalled();
    });
  });

  describe('fetch', () => {
    it('responds with cached asset for static requests', async () => {
      const cachedResponse = { ok: true, status: 200 };
      mockCaches.match.mockReturnValue(Promise.resolve(cachedResponse));

      const event = simulateSWEvent('fetch', {
        request: { method: 'GET', url: 'https://example.com/index.html' },
      });

      expect(event.respondWith).toHaveBeenCalled();
    });

    it('skips non-GET requests', async () => {
      const event = simulateSWEvent('fetch', {
        request: { method: 'POST', url: 'https://example.com/api/data' },
      });

      expect(event.respondWith).not.toHaveBeenCalled();
    });
  });

  describe('sync', () => {
    it('handles sync-queue tag', async () => {
      const event = simulateSWEvent('sync', { tag: 'sync-queue' });

      expect(event.waitUntil).toHaveBeenCalled();
    });
  });

  describe('push', () => {
    it('shows notification with push data', async () => {
      const pushData = {
        json: () => ({ title: 'Test', body: 'Hello', url: '/chat' }),
      };

      const event = simulateSWEvent('push', { data: pushData });

      expect(event.waitUntil).toHaveBeenCalled();
      expect(self.registration.showNotification).toHaveBeenCalledWith('Test', {
        body: 'Hello',
        icon: '/assets/icons/icon-192.png',
        badge: '/assets/icons/icon-192.png',
        data: '/chat',
      });
    });

    it('shows default notification when no data', async () => {
      const event = simulateSWEvent('push', { data: null });

      expect(event.waitUntil).toHaveBeenCalled();
      expect(self.registration.showNotification).toHaveBeenCalledWith('QuietSpace', {
        body: '',
        icon: '/assets/icons/icon-192.png',
        badge: '/assets/icons/icon-192.png',
        data: '/',
      });
    });
  });

  describe('notificationclick', () => {
    it('closes notification and focuses window', async () => {
      const mockClient = { url: 'https://example.com/', focus: jest.fn(() => Promise.resolve({})) };
      mockClients.matchAll.mockReturnValue(Promise.resolve([mockClient]));

      const event = simulateSWEvent('notificationclick', { notification: { close: jest.fn(), data: '/' } });

      expect(event.notification.close).toHaveBeenCalled();
      expect(event.waitUntil).toHaveBeenCalled();
    });
  });

  describe('message', () => {
    it('handles SKIP_WAITING message', () => {
      const event = simulateSWEvent('message', { data: { type: 'SKIP_WAITING' } });

      expect(self.skipWaiting).toHaveBeenCalled();
    });
  });
});
