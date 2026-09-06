import { jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

import ErrorService from '@/modules/error';

describe('Error module', () => {
  describe('ErrorService facade', () => {
    it('should have all 15 methods', () => {
      expect(typeof ErrorService.createPresenterErrorBoundary).toBe('function');
      expect(typeof ErrorService.withServiceBoundary).toBe('function');
      expect(typeof ErrorService.tryCatch).toBe('function');
      expect(typeof ErrorService.destroyComponentPair).toBe('function');
      expect(typeof ErrorService.mountFallbackUI).toBe('function');
      expect(typeof ErrorService.initErrorHandling).toBe('function');
      expect(typeof ErrorService.registerErrorHandler).toBe('function');
      expect(typeof ErrorService.getErrorHandler).toBe('function');
      expect(typeof ErrorService.removeErrorHandler).toBe('function');
      expect(typeof ErrorService.handleError).toBe('function');
      expect(typeof ErrorService.classifyError).toBe('function');
      expect(typeof ErrorService.getUserMessage).toBe('function');
      expect(typeof ErrorService.getSeverity).toBe('function');
      expect(typeof ErrorService.createMock).toBe('function');
    });

    it('should have errorReporter as an object', () => {
      expect(ErrorService.errorReporter).toBeDefined();
      expect(typeof ErrorService.errorReporter.logError).toBe('function');
    });
  });

  describe('createMockErrorService', () => {
    it('should return an object with all ErrorService methods', () => {
      const mock = ErrorService.createMock();

      expect(typeof mock.createPresenterErrorBoundary).toBe('function');
      expect(typeof mock.withServiceBoundary).toBe('function');
      expect(typeof mock.tryCatch).toBe('function');
      expect(typeof mock.destroyComponentPair).toBe('function');
      expect(typeof mock.mountFallbackUI).toBe('function');
      expect(typeof mock.initErrorHandling).toBe('function');
      expect(typeof mock.registerErrorHandler).toBe('function');
      expect(typeof mock.getErrorHandler).toBe('function');
      expect(typeof mock.removeErrorHandler).toBe('function');
      expect(typeof mock.handleError).toBe('function');
      expect(typeof mock.classifyError).toBe('function');
      expect(typeof mock.getUserMessage).toBe('function');
      expect(typeof mock.getSeverity).toBe('function');
    });

    it('should allow overriding specific methods', () => {
      const customFn = jest.fn(() => 'custom');
      const mock = ErrorService.createMock({ classifyError: customFn });

      expect(mock.classifyError).toBe(customFn);
      expect(mock.classifyError()).toBe('custom');
    });
  });
});
