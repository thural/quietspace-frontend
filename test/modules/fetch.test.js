import { describe, it, expect, jest, beforeEach } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const mod = await import('@/modules/fetch');
const FetchUtils = mod.default;
const { createMockFetchUtils } = mod;

describe('FetchUtils facade contract', () => {
  it('exports a default FetchUtils object', () => {
    expect(FetchUtils).toBeDefined();
    expect(typeof FetchUtils).toBe('object');
  });

  it('has all facade methods', () => {
    expect(typeof FetchUtils.buildPageParams).toBe('function');
    expect(typeof FetchUtils.getNextPageParam).toBe('function');
    expect(typeof FetchUtils.getPreviousPageParam).toBe('function');
    expect(typeof FetchUtils.pageReducer).toBe('function');
  });

  it('has createMock property', () => {
    expect(FetchUtils.createMock).toBe(createMockFetchUtils);
  });

  it('bare named exports still work', () => {
    expect(typeof mod.buildPageParams).toBe('function');
    expect(typeof mod.getNextPageParam).toBe('function');
    expect(typeof mod.getPreviousPageParam).toBe('function');
    expect(typeof mod.pageReducer).toBe('function');
  });
});

describe('FetchUtils registerFetchUtils', () => {
  it('is exported as a named function', () => {
    expect(typeof mod.registerFetchUtils).toBe('function');
  });

  it('registers the facade on a mock registry', () => {
    const mockRegistry = { register: jest.fn() };
    mod.registerFetchUtils(mockRegistry);
    expect(mockRegistry.register).toHaveBeenCalledWith('fetch', FetchUtils);
  });
});

describe('createMockFetchUtils', () => {
  it('returns an object with all methods mocked', () => {
    const mock = createMockFetchUtils();
    expect(typeof mock.buildPageParams).toBe('function');
    expect(typeof mock.getNextPageParam).toBe('function');
    expect(typeof mock.getPreviousPageParam).toBe('function');
    expect(typeof mock.pageReducer).toBe('function');
  });

  it('each method returns a sensible default', () => {
    const mock = createMockFetchUtils();
    expect(mock.buildPageParams(1)).toBe('?page-number=0&page-size=10');
    expect(mock.getNextPageParam({ page: { number: 0, totalPages: 5 } })).toBe(1);
    expect(mock.getPreviousPageParam({ page: { number: 1, totalPages: 5 } })).toBe(0);
    expect(mock.pageReducer([], { content: [1, 2] })).toEqual([]);
  });

  it('accepts overrides', () => {
    const customFn = jest.fn().mockReturnValue('?custom');
    const mock = createMockFetchUtils({ buildPageParams: customFn });
    expect(mock.buildPageParams(1)).toBe('?custom');
    expect(mock.getNextPageParam).not.toBe(customFn);
  });
});
