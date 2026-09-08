import { describe, it, expect, jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const facadeMod = await import('@/modules/store');
const storesMod = await import('@/modules/store/stores.js');
const StoreService = facadeMod.default;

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
    // Domain stores must NOT be on the facade
    expect(keys).not.toContain('useAuthStore');
    expect(keys).not.toContain('useChatStore');
  });

  it('does not export domain stores as named exports from facade', () => {
    expect(facadeMod.useAuthStore).toBeUndefined();
    expect(facadeMod.useChatStore).toBeUndefined();
  });
});

describe('Domain stores (L1)', () => {
  it('exports domain stores from stores.js', () => {
    expect(storesMod.useAuthStore).toBeDefined();
    expect(storesMod.useChatStore).toBeDefined();
    expect(storesMod.useNotificationStore).toBeDefined();
    expect(storesMod.useStompStore).toBeDefined();
    expect(storesMod.useThemeStore).toBeDefined();
    expect(storesMod.viewStore).toBeDefined();
  });
});

describe('StoreService registerStoreService', () => {
  it('is exported as a named function', () => {
    expect(typeof facadeMod.registerStoreService).toBe('function');
  });

  it('registers the facade on a mock registry', () => {
    const mockRegistry = { register: jest.fn() };
    facadeMod.registerStoreService(mockRegistry);
    expect(mockRegistry.register).toHaveBeenCalledWith('store', StoreService);
  });
});
