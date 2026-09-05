import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  on: jest.fn(),
  EVENT: {
    APP_ERROR: 'app:error',
  },
}));

const { emit, EVENT } = await import('@/core/EventBus');
const {
  createPresenterErrorBoundary,
  withServiceBoundary,
  tryCatch,
  destroyComponentPair,
  mountFallbackUI,
} = await import('@/modules/error/boundary.js');

describe('ErrorBoundary', () => {
  beforeEach(() => {
    emit.mockClear();
  });

  describe('createPresenterErrorBoundary', () => {
    it('wraps onInit to catch errors', () => {
      const onError = jest.fn();
      const boundary = createPresenterErrorBoundary({ onError });

      const mockPresenter = {
        onInit: () => { throw new Error('init failed'); },
        view: { setError: jest.fn() },
        constructor: { name: 'TestPresenter' },
      };

      boundary(mockPresenter);
      mockPresenter.onInit();

      expect(onError).toHaveBeenCalled();
      expect(emit).toHaveBeenCalledWith(EVENT.APP_ERROR, expect.objectContaining({
        presenter: 'TestPresenter',
      }));
    });

    it('calls view.setError when error occurs', () => {
      const boundary = createPresenterErrorBoundary();
      const mockView = { setError: jest.fn() };
      const mockPresenter = {
        onInit: () => { throw new Error('fail'); },
        view: mockView,
        constructor: { name: 'Test' },
      };

      boundary(mockPresenter);
      mockPresenter.onInit();

      expect(mockView.setError).toHaveBeenCalled();
    });

    it('calls onFallback when view.setError not available', () => {
      const onFallback = jest.fn();
      const boundary = createPresenterErrorBoundary({ onFallback });
      const mockPresenter = {
        onInit: () => { throw new Error('fail'); },
        view: {},
        constructor: { name: 'Test' },
      };

      boundary(mockPresenter);
      mockPresenter.onInit();

      expect(onFallback).toHaveBeenCalled();
    });

    it('returns presenter unchanged when no error', () => {
      const boundary = createPresenterErrorBoundary();
      const mockPresenter = {
        onInit: () => 'success',
        constructor: { name: 'Test' },
      };

      const result = boundary(mockPresenter);
      expect(result).toBe(mockPresenter);
      expect(result.onInit()).toBe('success');
    });
  });

  describe('withServiceBoundary', () => {
    it('wraps async service calls to catch errors', async () => {
      const onError = jest.fn();
      const serviceFn = async () => { throw new Error('service failed'); };
      const wrapped = withServiceBoundary(serviceFn, { onError, defaultValue: 'fallback' });

      const result = await wrapped();

      expect(result).toBe('fallback');
      expect(onError).toHaveBeenCalled();
    });

    it('returns defaultValue on error', async () => {
      const serviceFn = async () => { throw new Error('fail'); };
      const wrapped = withServiceBoundary(serviceFn, { defaultValue: null });

      const result = await wrapped();

      expect(result).toBeNull();
    });

    it('returns result when no error', async () => {
      const serviceFn = async () => 'data';
      const wrapped = withServiceBoundary(serviceFn);

      const result = await wrapped();

      expect(result).toBe('data');
    });
  });

  describe('tryCatch', () => {
    it('catches errors in async operations', async () => {
      const onError = jest.fn();
      const tc = tryCatch({ onError, defaultValue: 'fallback' });

      const result = await tc(async () => { throw new Error('fail'); });

      expect(result).toBe('fallback');
      expect(onError).toHaveBeenCalled();
    });

    it('returns result when no error', async () => {
      const tc = tryCatch();

      const result = await tc(async () => 'success');

      expect(result).toBe('success');
    });
  });

  describe('destroyComponentPair', () => {
    it('safely destroys presenter and view', () => {
      const presenter = { destroy: jest.fn() };
      const view = { destroy: jest.fn() };

      destroyComponentPair(presenter, view);

      expect(presenter.destroy).toHaveBeenCalled();
      expect(view.destroy).toHaveBeenCalled();
    });

    it('handles errors during presenter destroy', () => {
      const presenter = { destroy: () => { throw new Error('fail'); } };
      const view = { destroy: jest.fn() };

      expect(() => destroyComponentPair(presenter, view)).not.toThrow();
      expect(view.destroy).toHaveBeenCalled();
    });

    it('handles errors during view destroy', () => {
      const presenter = { destroy: jest.fn() };
      const view = { destroy: () => { throw new Error('fail'); } };

      expect(() => destroyComponentPair(presenter, view)).not.toThrow();
      expect(presenter.destroy).toHaveBeenCalled();
    });

    it('handles null arguments', () => {
      expect(() => destroyComponentPair(null, null)).not.toThrow();
    });
  });

  describe('mountFallbackUI', () => {
    it('creates and appends fallback element', () => {
      const container = document.createElement('div');
      const result = mountFallbackUI({ container, message: 'Error occurred' });

      expect(container.querySelector('.error-boundary-fallback')).not.toBeNull();
      expect(result).toBeDefined();
      expect(typeof result.destroy).toBe('function');
    });

    it('includes retry button when onRetry provided', () => {
      const container = document.createElement('div');
      const onRetry = jest.fn();
      mountFallbackUI({ container, onRetry });

      const btn = container.querySelector('.retry-btn');
      expect(btn).not.toBeNull();
    });

    it('calls destroy to remove fallback', () => {
      const container = document.createElement('div');
      const result = mountFallbackUI({ container });

      result.destroy();
      expect(container.querySelector('.error-boundary-fallback')).toBeNull();
    });

    it('returns null when container is null', () => {
      const result = mountFallbackUI({ container: null });
      expect(result).toBeNull();
    });
  });
});
