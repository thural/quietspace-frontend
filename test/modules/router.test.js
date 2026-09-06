import { jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

import RouterService from '@/modules/router';

describe('Router module', () => {
  describe('RouterService facade', () => {
    it('should have all 7 methods', () => {
      expect(typeof RouterService.createRouter).toBe('function');
      expect(typeof RouterService.navigatePath).toBe('function');
      expect(typeof RouterService.goBack).toBe('function');
      expect(typeof RouterService.goForward).toBe('function');
      expect(typeof RouterService.go).toBe('function');
      expect(typeof RouterService.replacePath).toBe('function');
      expect(typeof RouterService.createMock).toBe('function');
    });
  });

  describe('createMockRouterService', () => {
    it('should return an object with all RouterService methods', () => {
      const mock = RouterService.createMock();

      expect(typeof mock.createRouter).toBe('function');
      expect(typeof mock.navigatePath).toBe('function');
      expect(typeof mock.goBack).toBe('function');
      expect(typeof mock.goForward).toBe('function');
      expect(typeof mock.go).toBe('function');
      expect(typeof mock.replacePath).toBe('function');
    });

    it('should allow overriding specific methods', () => {
      const customFn = jest.fn(() => 'custom');
      const mock = RouterService.createMock({ goBack: customFn });

      expect(mock.goBack).toBe(customFn);
      expect(mock.goBack()).toBe('custom');
    });
  });
});
