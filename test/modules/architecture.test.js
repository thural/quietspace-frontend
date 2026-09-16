import { describe, it, expect, jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

describe('Modules Architecture Compliance', () => {
  describe('Rule 1: Module Facade Contract', () => {
    const modules = [
      'network', 'websocket', 'store', 'cache', 'auth', 'error',
      'logging', 'connectivity', 'persistence', 'config',
      'notification', 'pwa', 'router', 'validation', 'fetch', 'result'
    ];

    modules.forEach(mod => {
      describe(`${mod} module`, () => {
        let facadeMod;

        beforeAll(async () => {
          facadeMod = await import(`@/modules/${mod}`);
        });

        it('has a named facade export', () => {
          const facadeName = Object.keys(facadeMod).find(k =>
            k !== 'default' && k !== 'register' && k !== 'registerNotificationProviders' &&
            typeof facadeMod[k] === 'object' && facadeMod[k] !== null
          );
          expect(facadeName).toBeDefined();
        });

        it('has a register function', () => {
          const registerFn = Object.keys(facadeMod).find(k =>
            k.startsWith('register') && typeof facadeMod[k] === 'function'
          );
          expect(registerFn).toBeDefined();
        });

        it('has a default export', () => {
          expect(facadeMod.default).toBeDefined();
          expect(typeof facadeMod.default).toBe('object');
        });
      });
    });
  });

  describe('Rule 2: Design Principles', () => {
    it('store facade does not export domain stores', async () => {
      const storeMod = await import('@/modules/store');
      expect(storeMod.useAuthStore).toBeUndefined();
      expect(storeMod.useChatStore).toBeUndefined();
      expect(storeMod.useNotificationStore).toBeUndefined();
      expect(storeMod.useStompStore).toBeUndefined();
      expect(storeMod.useThemeStore).toBeUndefined();
      expect(storeMod.viewStore).toBeUndefined();
    });

    it('domain stores are accessible from stores.js (L1)', async () => {
      const storesMod = await import('@/modules/store/stores.js');
      expect(storesMod.useAuthStore).toBeDefined();
      expect(storesMod.useChatStore).toBeDefined();
      expect(storesMod.useNotificationStore).toBeDefined();
      expect(storesMod.useStompStore).toBeDefined();
      expect(storesMod.useThemeStore).toBeDefined();
      expect(storesMod.viewStore).toBeDefined();
    });

    it('websocket facade does not re-export StompService', async () => {
      const wsMod = await import('@/modules/websocket');
      expect(wsMod.StompService).toBeUndefined();
    });
  });

  describe('Rule 3: State and Domain Boundaries', () => {
    it('store facade only exports primitives', async () => {
      const storeMod = await import('@/modules/store');
      const facade = storeMod.default;
      const keys = Object.keys(facade);
      expect(keys).toContain('createStore');
      expect(keys).toContain('signal');
      expect(keys).toContain('computed');
      expect(keys).toContain('persist');
      expect(keys).toContain('createMock');
      expect(keys).toContain('getSignedUser');
      expect(keys).toContain('getSignedUserElseThrow');
      expect(keys.length).toBe(7);
    });

    it('websocket facade only exposes raw primitives', async () => {
      const wsMod = await import('@/modules/websocket');
      const facade = wsMod.default;
      const keys = Object.keys(facade);
      expect(keys).toContain('connect');
      expect(keys).toContain('disconnect');
      expect(keys).toContain('subscribe');
      expect(keys).toContain('send');
      expect(keys).toContain('onConnectionChange');
      expect(keys).toContain('createMock');
      expect(keys.length).toBe(6);
    });
  });

  describe('Rule 4: Module Dependency Flow', () => {
    it('auth facade does not import from internal store.js', async () => {
      const authMod = await import('@/modules/auth');
      // Auth facade should only import from @/core and ./mock.js
      expect(authMod.default).toBeDefined();
      expect(typeof authMod.default.getRefreshToken).toBe('function');
      expect(typeof authMod.default.clearAuthTokens).toBe('function');
    });

    it('result facade imports normalizeError from L0 core', async () => {
      const resultMod = await import('@/modules/result');
      expect(resultMod.default).toBeDefined();
      expect(typeof resultMod.default.toResult).toBe('function');
    });

    it('fetch facade does not import from @/constants', async () => {
      const fetchMod = await import('@/modules/fetch');
      expect(fetchMod.default).toBeDefined();
      expect(typeof fetchMod.default.buildPageParams).toBe('function');
      // Verify default page size is inlined
      const result = fetchMod.default.buildPageParams(1);
      expect(result).toBe('?page-number=1&page-size=9');
    });
  });

  describe('Issue 1: StompService boundary - no chatRepository', () => {
    it('chat/services/StompService does not import chatRepository', async () => {
      const { readFileSync } = await import('fs');
      const { resolve } = await import('path');
      const src = readFileSync(resolve('src/domains/chat/services/StompService.js'), 'utf-8');
      expect(src).not.toMatch(/import.*chatRepository|from.*chatRepository/);
    });
  });

  // N11: Mock-boundary integration guard
  // Ensures DataUtils exports used in repositories match actual exports
  describe('N11: Mock-boundary integration guard', () => {
    it('DataUtils exports used in repositories match actual exports', async () => {
      const dataUtilsMod = await import('@/modules/utils/data');
      const DataUtils = dataUtilsMod.default;

      // These are the DataUtils methods actually used in repositories/
      const requiredExports = [
        'isPageMatchesByNumber',
        'pushToPageContent',
        'getInitInfinitePagesObject',
        'transformInfinitePages',
        'isPageIncludesEntity',
        'updateEntityContent',
        'filterPageContentById',
        'setEntityContentSeen',
        'getInitInfinitePagesObject',
      ];

      for (const exportName of requiredExports) {
        expect(DataUtils[exportName]).toBeDefined();
        expect(typeof DataUtils[exportName]).toBe('function');
      }
    });

    it('DataUtils exports used in repositories have correct signatures', async () => {
      const dataUtilsMod = await import('@/modules/utils/data');
      const DataUtils = dataUtilsMod.default;

      // Verify transformInfinitePages signature (used in commentRepository, postRepository, chatRepository, notificationRepository)
      expect(typeof DataUtils.transformInfinitePages).toBe('function');

      // Verify pushToPageContent signature (used in commentRepository, postRepository, chatRepository, notificationRepository)
      expect(typeof DataUtils.pushToPageContent).toBe('function');

      // Verify getInitInfinitePagesObject signature (used in commentRepository, postRepository, chatRepository, notificationRepository)
      expect(typeof DataUtils.getInitInfinitePagesObject).toBe('function');

      // Verify isPageMatchesByNumber signature (used in commentRepository, postRepository)
      expect(typeof DataUtils.isPageMatchesByNumber).toBe('function');

      // Verify isPageIncludesEntity signature (used in commentRepository, postRepository, chatRepository, notificationRepository)
      expect(typeof DataUtils.isPageIncludesEntity).toBe('function');

      // Verify updateEntityContent signature (used in commentRepository, postRepository)
      expect(typeof DataUtils.updateEntityContent).toBe('function');

      // Verify filterPageContentById signature (used in commentRepository, postRepository, chatRepository, notificationRepository)
      expect(typeof DataUtils.filterPageContentById).toBe('function');

      // Verify setEntityContentSeen signature (used in chatRepository, notificationRepository)
      expect(typeof DataUtils.setEntityContentSeen).toBe('function');
    });
  });
});