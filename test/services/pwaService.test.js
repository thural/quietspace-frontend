import { jest } from '@jest/globals';

const mockSyncRegister = jest.fn(() => Promise.resolve());
const mockRegister = jest.fn();
const mockAddEventListener = jest.fn();
const mockServiceWorker = {
  register: mockRegister,
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
};

describe('pwaService', () => {
  let pwaService;
  let mockRegistration;

  beforeEach(async () => {
    jest.resetModules();
    mockSyncRegister.mockReset();
    mockRegister.mockReset();
    mockAddEventListener.mockReset();
    mockServiceWorker.addEventListener.mockReset();
    mockServiceWorker.removeEventListener.mockReset();

    mockRegistration = {
      scope: '/',
      waiting: null,
      installing: null,
      addEventListener: mockAddEventListener,
      sync: { register: mockSyncRegister },
    };

    Object.defineProperty(navigator, 'serviceWorker', {
      value: mockServiceWorker,
      writable: true,
      configurable: true,
    });

    pwaService = await import('@/services/pwaService');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('registerServiceWorker', () => {
    it('should register service worker successfully', async () => {
      mockRegister.mockResolvedValue(mockRegistration);

      const result = await pwaService.registerServiceWorker();

      expect(mockRegister).toHaveBeenCalledWith('/sw.js', { scope: '/' });
      expect(result).toBe(mockRegistration);
    });

    it('should return null if service workers not supported', async () => {
      Object.defineProperty(navigator, 'serviceWorker', { value: undefined, configurable: true });
      jest.resetModules();
      const mod = await import('@/services/pwaService');
      const result = await mod.registerServiceWorker();
      expect(result).toBeNull();
    });

    it('should return null on registration error', async () => {
      mockRegister.mockRejectedValue(new Error('Registration failed'));

      const result = await pwaService.registerServiceWorker();

      expect(result).toBeNull();
    });
  });

  describe('isUpdateAvailable', () => {
    it('should return false when no registration', () => {
      expect(pwaService.isUpdateAvailable()).toBe(false);
    });
  });

  describe('onUpdateAvailable', () => {
    it('should return an unsubscribe function', () => {
      const unsub = pwaService.onUpdateAvailable(() => {});
      expect(typeof unsub).toBe('function');
      unsub();
    });
  });

  describe('getRegistration', () => {
    it('should return null initially', () => {
      expect(pwaService.getRegistration()).toBeNull();
    });
  });

  describe('isBackgroundSyncSupported', () => {
    it('should return false when no registration', () => {
      expect(pwaService.isBackgroundSyncSupported()).toBe(false);
    });

    it('should return true when sync is available', async () => {
      mockRegister.mockResolvedValue(mockRegistration);
      await pwaService.registerServiceWorker();
      expect(pwaService.isBackgroundSyncSupported()).toBe(true);
    });
  });

  describe('requestBackgroundSync', () => {
    it('should register sync tag when supported', async () => {
      mockRegister.mockResolvedValue(mockRegistration);
      await pwaService.registerServiceWorker();

      const result = await pwaService.requestBackgroundSync();

      expect(mockSyncRegister).toHaveBeenCalledWith('sync-queue');
      expect(result).toBe(true);
    });

    it('should return false when sync not supported', async () => {
      const result = await pwaService.requestBackgroundSync();
      expect(result).toBe(false);
    });

    it('should return false on sync registration error', async () => {
      mockSyncRegister.mockRejectedValue(new Error('Sync failed'));
      mockRegister.mockResolvedValue(mockRegistration);
      await pwaService.registerServiceWorker();

      const result = await pwaService.requestBackgroundSync();

      expect(result).toBe(false);
    });
  });

  describe('onSWMessage', () => {
    it('should return an unsubscribe function', () => {
      const unsub = pwaService.onSWMessage(() => {});
      expect(typeof unsub).toBe('function');
      unsub();
    });
  });
});
