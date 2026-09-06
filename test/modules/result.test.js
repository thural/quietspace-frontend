import { describe, it, expect, jest, beforeEach } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const mod = await import('@/modules/result');
const ResultUtils = mod.default;
const { createMockResultUtils } = mod;

describe('ResultUtils facade contract', () => {
  it('exports a default ResultUtils object', () => {
    expect(ResultUtils).toBeDefined();
    expect(typeof ResultUtils).toBe('object');
  });

  it('has all facade methods', () => {
    expect(typeof ResultUtils.toResult).toBe('function');
    expect(typeof ResultUtils.toSuccessResult).toBe('function');
    expect(typeof ResultUtils.toErrorResult).toBe('function');
    expect(typeof ResultUtils.isSuccess).toBe('function');
    expect(typeof ResultUtils.isError).toBe('function');
    expect(typeof ResultUtils.getData).toBe('function');
    expect(typeof ResultUtils.getError).toBe('function');
  });

  it('has createMock property', () => {
    expect(ResultUtils.createMock).toBe(createMockResultUtils);
  });

  it('bare named exports still work', () => {
    expect(typeof mod.toResult).toBe('function');
    expect(typeof mod.isSuccess).toBe('function');
    expect(typeof mod.getData).toBe('function');
  });
});

describe('ResultUtils registerResultUtils', () => {
  it('is exported as a named function', () => {
    expect(typeof mod.registerResultUtils).toBe('function');
  });

  it('registers the facade on a mock registry', () => {
    const mockRegistry = { register: jest.fn() };
    mod.registerResultUtils(mockRegistry);
    expect(mockRegistry.register).toHaveBeenCalledWith('result', ResultUtils);
  });
});

describe('ResultUtils functions', () => {
  it('toSuccessResult creates a success result', () => {
    const result = mod.toSuccessResult('data');
    expect(result).toEqual({ success: true, data: 'data' });
  });

  it('isSuccess returns true for success results', () => {
    expect(mod.isSuccess({ success: true })).toBe(true);
    expect(mod.isSuccess({ success: false })).toBe(false);
  });

  it('isError returns true for error results', () => {
    expect(mod.isError({ success: false })).toBe(true);
    expect(mod.isError({ success: true })).toBe(false);
  });

  it('getData returns data for success results', () => {
    expect(mod.getData({ success: true, data: 42 })).toBe(42);
    expect(mod.getData({ success: false, data: 42 })).toBeNull();
  });
});

describe('createMockResultUtils', () => {
  it('returns an object with all methods mocked', () => {
    const mock = createMockResultUtils();
    expect(typeof mock.toResult).toBe('function');
    expect(typeof mock.toSuccessResult).toBe('function');
    expect(typeof mock.toErrorResult).toBe('function');
    expect(typeof mock.isSuccess).toBe('function');
    expect(typeof mock.isError).toBe('function');
    expect(typeof mock.getData).toBe('function');
    expect(typeof mock.getError).toBe('function');
  });

  it('accepts overrides', () => {
    const customFn = jest.fn().mockReturnValue({ success: false, error: 'custom' });
    const mock = createMockResultUtils({ toErrorResult: customFn });
    expect(mock.toErrorResult('x')).toEqual({ success: false, error: 'custom' });
  });
});
