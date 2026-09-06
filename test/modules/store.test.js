import { describe, it, expect, jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const storeMod = await import('@/modules/store');
const StoreService = storeMod.default;

describe('StoreService facade contract', () => {
  it('exports a default StoreService object', () => {
    expect(StoreService).toBeDefined();
    expect(typeof StoreService).toBe('object');
  });

  it('has only primitive methods - no domain stores', () => {
    const keys = Object.keys(StoreService);
    expect(keys).toContain('createStore');
    expect(keys).toContain('signal');
    expect(keys).toContain('computed');
    expect(keys).toContain('persist');
    expect(keys).toContain('createMock');
    // Domain stores must NOT be on the facade
    expect(keys).not.toContain('useAuthStore');
    expect(keys).not.toContain('useChatStore');
    expect(keys).not.toContain('useNotificationStore');
    expect(keys).not.toContain('useStompStore');
    expect(keys).not.toContain('useThemeStore');
    expect(keys).not.toContain('viewStore');
  });

  it('does not export domain stores as named exports', () => {
    expect(storeMod.useAuthStore).toBeUndefined();
    expect(storeMod.useChatStore).toBeUndefined();
    expect(storeMod.useNotificationStore).toBeUndefined();
    expect(storeMod.useStompStore).toBeUndefined();
    expect(storeMod.useThemeStore).toBeUndefined();
    expect(storeMod.viewStore).toBeUndefined();
  });

  it('domain stores are accessible from stores.js directly', async () => {
    const stores = await import('@/modules/store/stores.js');
    expect(stores.useAuthStore).toBeDefined();
    expect(stores.useChatStore).toBeDefined();
    expect(stores.useNotificationStore).toBeDefined();
    expect(stores.useStompStore).toBeDefined();
    expect(stores.useThemeStore).toBeDefined();
    expect(stores.viewStore).toBeDefined();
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
