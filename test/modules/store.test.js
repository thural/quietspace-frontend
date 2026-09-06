import { describe, it, expect, jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const storeMod = await import('@/modules/store');
const StoreService = storeMod.default;

describe('StoreService facade contract', () => {
  it('exports a default StoreService object', () => {
    expect(StoreService).toBeDefined();
    expect(typeof StoreService).toBe('object');
  });

  it('has only primitive methods on the facade object', () => {
    const keys = Object.keys(StoreService);
    expect(keys).toContain('createStore');
    expect(keys).toContain('signal');
    expect(keys).toContain('computed');
    expect(keys).toContain('persist');
    expect(keys).toContain('createMock');
    // Domain stores are on the facade object itself (not nested under StoreService)
    expect(keys).not.toContain('useAuthStore');
    expect(keys).not.toContain('useChatStore');
  });

  it('exports domain stores as named exports from the module', () => {
    expect(storeMod.useAuthStore).toBeDefined();
    expect(storeMod.useChatStore).toBeDefined();
    expect(storeMod.useNotificationStore).toBeDefined();
    expect(storeMod.useStompStore).toBeDefined();
    expect(storeMod.useThemeStore).toBeDefined();
    expect(storeMod.viewStore).toBeDefined();
  });
});

describe('StoreService registerStoreService', () => {
  it('is exported as a named function', () => {
    expect(typeof storeMod.registerStoreService).toBe('function');
  });

  it('registers the facade on a mock registry', () => {
    const mockRegistry = { register: jest.fn() };
    storeMod.registerStoreService(mockRegistry);
    expect(mockRegistry.register).toHaveBeenCalledWith('store', StoreService);
  });
});
