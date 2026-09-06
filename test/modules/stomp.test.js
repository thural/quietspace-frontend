import { describe, it, expect, jest, beforeEach } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const mod = await import('@/modules/stomp');
const StompUtils = mod.default;
const { createMockStompUtils } = mod;

describe('StompUtils facade contract', () => {
  it('exports a default StompUtils object', () => {
    expect(StompUtils).toBeDefined();
    expect(typeof StompUtils).toBe('object');
  });

  it('has all facade methods', () => {
    expect(typeof StompUtils.createStompClient).toBe('function');
    expect(typeof StompUtils.handleStompError).toBe('function');
    expect(typeof StompUtils.openStompConnection).toBe('function');
    expect(typeof StompUtils.sendStompMessage).toBe('function');
    expect(typeof StompUtils.subscribeToDestination).toBe('function');
    expect(typeof StompUtils.disconnectStompClient).toBe('function');
    expect(typeof StompUtils.setStompAutoReconnect).toBe('function');
  });

  it('has createMock property', () => {
    expect(StompUtils.createMock).toBe(createMockStompUtils);
  });

  it('bare named exports still work', () => {
    expect(typeof mod.createStompClient).toBe('function');
    expect(typeof mod.handleStompError).toBe('function');
    expect(typeof mod.openStompConnection).toBe('function');
    expect(typeof mod.sendStompMessage).toBe('function');
    expect(typeof mod.subscribeToDestination).toBe('function');
    expect(typeof mod.disconnectStompClient).toBe('function');
    expect(typeof mod.setStompAutoReconnect).toBe('function');
  });
});

describe('StompUtils registerStompUtils', () => {
  it('is exported as a named function', () => {
    expect(typeof mod.registerStompUtils).toBe('function');
  });

  it('registers the facade on a mock registry', () => {
    const mockRegistry = { register: jest.fn() };
    mod.registerStompUtils(mockRegistry);
    expect(mockRegistry.register).toHaveBeenCalledWith('stomp', StompUtils);
  });
});

describe('createMockStompUtils', () => {
  it('returns an object with all methods mocked', () => {
    const mock = createMockStompUtils();
    expect(typeof mock.createStompClient).toBe('function');
    expect(typeof mock.handleStompError).toBe('function');
    expect(typeof mock.openStompConnection).toBe('function');
    expect(typeof mock.sendStompMessage).toBe('function');
    expect(typeof mock.subscribeToDestination).toBe('function');
    expect(typeof mock.disconnectStompClient).toBe('function');
    expect(typeof mock.setStompAutoReconnect).toBe('function');
  });

  it('each method returns a sensible default', () => {
    const mock = createMockStompUtils();
    expect(mock.createStompClient()).toEqual({});
    expect(mock.handleStompError('err')).toBeInstanceOf(Error);
    expect(mock.openStompConnection({}, {})).toBeInstanceOf(Promise);
  });

  it('accepts overrides', () => {
    const customFn = jest.fn().mockReturnValue({ custom: true });
    const mock = createMockStompUtils({ createStompClient: customFn });
    expect(mock.createStompClient('/ws')).toEqual({ custom: true });
  });
});
