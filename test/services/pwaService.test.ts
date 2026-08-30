import { jest } from '@jest/globals';

// Mock navigator.serviceWorker
const mockRegister = jest.fn();
const mockServiceWorker = {
  register: mockRegister,
};

describe('pwaService', () => {
  let pwaService;

  beforeEach(async () => {
    // Reset modules
    jest.resetModules();

    // Mock navigator.serviceWorker
    Object.defineProperty(navigator, 'serviceWorker', {
      value: mockServiceWorker,
      writable: true,
      configurable: true,
    });
    mockRegister.mockReset();

    pwaService = await import('@/services/pwaService');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('registerServiceWorker', () => {
    it('should register service worker successfully', async () => {
      const mockRegistration = { scope: '/', waiting: null, installing: null, addEventListener: jest.fn() };
      mockRegister.mockResolvedValue(mockRegistration);

      const result = await pwaService.registerServiceWorker();

      expect(mockRegister).toHaveBeenCalledWith('/sw.js', { scope: '/' });
      expect(result).toBe(mockRegistration);
    });

    it('should return null if service workers not supported', async () => {
      Object.defineProperty(navigator, 'serviceWorker', { value: undefined, configurable: true });
      // Re-import to pick up the change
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
});
