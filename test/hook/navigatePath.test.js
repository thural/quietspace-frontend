import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';

jest.unstable_mockModule('@/core/EventBus.js', () => ({
  emit: jest.fn(),
  EVENT: { ROUTE_NAVIGATE: 'ROUTE_NAVIGATE' }
}));

const { navigatePath } = await import('@/services/hook/shared/navigationService.js');
const { emit, EVENT } = await import('@/core/EventBus.js');

describe('navigatePath', () => {
  const originalPushState = window.history.pushState;
  const originalDispatchEvent = window.dispatchEvent;

  beforeEach(() => {
    window.history.pushState = jest.fn();
    window.dispatchEvent = jest.fn();
    emit.mockClear();
  });

  afterEach(() => {
    window.history.pushState = originalPushState;
    window.dispatchEvent = originalDispatchEvent;
  });

  it('should call history.pushState', () => {
    navigatePath('/test-route');
    expect(window.history.pushState).toHaveBeenCalledWith({}, '', '/test-route');
  });

  it('should dispatch PopStateEvent', () => {
    navigatePath('/test-route');
    expect(window.dispatchEvent).toHaveBeenCalled();
    const eventArg = window.dispatchEvent.mock.calls[0][0];
    expect(eventArg).toBeInstanceOf(PopStateEvent);
  });

  it('should emit ROUTE_NAVIGATE via EventBus', () => {
    navigatePath('/test-route');
    expect(emit).toHaveBeenCalledWith(EVENT.ROUTE_NAVIGATE, '/test-route');
  });

  it('should be a function, not a hook', () => {
    expect(typeof navigatePath).toBe('function');
  });
});
