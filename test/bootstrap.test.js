import { jest } from '@jest/globals';

let initializeServices, destroyServices, registerService;

beforeAll(async () => {
    jest.unstable_mockModule('@/modules/websocket/stomp.js', () => ({
        StompService: {
            connect: jest.fn(),
            destroy: jest.fn(),
        },
    }));

    jest.unstable_mockModule('@/services/hook/chat/chatSocketService.js', () => ({
        default: jest.fn(),
        useChatSocket: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/notification/index.js', () => ({
        NotificationService: {
          createSocketService: jest.fn(),
          createBadgeService: jest.fn(),
          createMock: jest.fn(),
        },
      default: {
        createSocketService: jest.fn(),
        createBadgeService: jest.fn(),
        createMock: jest.fn(),
      },
        registerNotificationService: jest.fn(),
        registerNotificationProviders: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/hook/notification/notificationManager.js', () => ({
        notificationManager: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/hook/notification/notificationDisplay.js', () => ({
        notificationDisplay: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/network', () => ({
        get: jest.fn(),
        post: jest.fn(),
        put: jest.fn(),
        patch: jest.fn(),
        del: jest.fn(),
        setAuthToken: jest.fn(),
        NetworkService: {},
      default: {},
        registerNetworkService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/websocket', () => ({
        WebSocketService: {
            connect: jest.fn(),
            disconnect: jest.fn(),
        },
        StompService: {
            connect: jest.fn(),
            disconnect: jest.fn(),
            subscribe: jest.fn(),
            unsubscribe: jest.fn(),
            sendMessage: jest.fn(),
            onConnect: jest.fn(),
            onDisconnect: jest.fn(),
            destroy: jest.fn(),
            isConnected: false,
        },
      default: {},
        registerWebSocketService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/cache', () => ({
        get: jest.fn(),
        set: jest.fn(),
        invalidate: jest.fn(),
        invalidatePattern: jest.fn(),
        clear: jest.fn(),
        subscribe: jest.fn(),
        getQueryData: jest.fn(),
        setQueryData: jest.fn(),
        removeQueryData: jest.fn(),
        invalidateQueries: jest.fn(),
        clearQueryCache: jest.fn(),
        createQueryClient: jest.fn(),
        CacheService: {},
      default: {},
        registerCacheService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/store', () => ({
        createStore: jest.fn(),
        signal: jest.fn(),
        computed: jest.fn(),
        persist: jest.fn(),
        StoreService: {},
        default: {},
        registerStoreService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/store/stores.js', () => ({
        useAuthStore: { getState: jest.fn(() => ({ isAuthenticated: true, data: { accessToken: 'test-token' } })), setState: jest.fn() },
        useChatStore: { getState: jest.fn(() => ({})), setState: jest.fn() },
        useNotificationStore: { getState: jest.fn(() => ({})), setState: jest.fn() },
        useStompStore: { getState: jest.fn(() => ({})), setState: jest.fn() },
        useThemeStore: { getState: jest.fn(() => ({ data: false })), setState: jest.fn() },
        viewStore: { getState: jest.fn(() => ({ data: {} })), setState: jest.fn() },
    }));

    jest.unstable_mockModule('@/modules/validation', () => {
        const fn = () => jest.fn(() => ({ valid: true, errors: [], value: undefined }));
        const ValidationService = {};
      return {
        validateIsArray: jest.fn((o) => o),
        validateIsBoolean: jest.fn((o) => o),
        validateIsDate: jest.fn((o) => o),
        validateIsFunction: jest.fn((o) => o),
        validateIsNotNull: jest.fn((o) => o),
        validateIsNotNullish: jest.fn((o) => o),
        validateIsNotUndefined: jest.fn((o) => o),
        validateIsNumber: jest.fn((o) => o),
        validateIsObject: jest.fn((o) => o),
        validateIsString: jest.fn((o) => o),
        validateIsSymbol: jest.fn((o) => o),
        registerValidator: jest.fn(),
        getValidator: jest.fn(),
        validateRequired: fn(),
        validateNotNullish: fn(),
        validateString: fn(),
        validateNumber: fn(),
        validateObject: fn(),
        validateArray: fn(),
        validateMinLength: fn(),
        validateMaxLength: fn(),
        validatePattern: fn(),
        validateEnum: fn(),
        validateAll: jest.fn(),
        validateFields: jest.fn(),
        createSchemaValidator: jest.fn(),
        ValidationService,
        default: ValidationService,
        registerValidationService: jest.fn(),
      };
    });

    jest.unstable_mockModule('@/modules/pwa/index.js', () => ({
        OfflineService: {},
      default: {},
        registerPWAService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/router/index.js', () => ({
        RouterService: {},
      default: {},
        registerRouterService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/error/index.js', () => ({
        ErrorService: {},
      default: {},
        registerErrorService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/logging/index.js', () => ({
        LoggerService: {},
      default: {},
        registerLoggerService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/connectivity/index.js', () => ({
        ConnectivityService: {},
      default: {},
        registerConnectivityService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/persistence/index.js', () => ({
        PersistenceService: {},
      default: {},
        registerPersistenceService: jest.fn(),
    }));

    jest.unstable_mockModule('@/modules/config/index.js', () => ({
        ConfigService: {},
      default: {},
        registerConfigService: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/hook/chat/userStatusSocketService.js', () => ({
        userStatusSocketService: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/data/useNotificationData.js', () => ({
        getNotifications: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/data/useChatData.js', () => ({
        getChats: jest.fn(),
        createChat: jest.fn(),
        getMessagesByChatId: jest.fn(),
        deleteChat: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/hook/auth/tokenRefreshService.js', () => ({
        tokenRefreshService: jest.fn(() => ({
            loadAccessToken: jest.fn(),
        })),
    }));

    const mod = await import('@/bootstrap.js');
    initializeServices = mod.initializeServices;
    destroyServices = mod.destroyServices;
    registerService = mod.registerService;
});

describe('bootstrap', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('initializeServices', () => {
        it('calls init on each registered service', async () => {
            const { WebSocketService } = await import('@/modules/websocket');
            const { useChatSocket } = await import('@/services/hook/chat/chatSocketService.js');
            const { NotificationService } = await import('@/modules/notification/index.js');
            const { userStatusSocketService } = await import('@/services/hook/chat/userStatusSocketService.js');
            const { getNotifications } = await import('@/services/data/useNotificationData.js');
            const { getChats } = await import('@/services/data/useChatData.js');
            const { tokenRefreshService } = await import('@/services/hook/auth/tokenRefreshService.js');

            initializeServices();

            expect(WebSocketService.connect).toHaveBeenCalled();
            expect(useChatSocket).toHaveBeenCalled();
            expect(NotificationService.createSocketService).toHaveBeenCalled();
            expect(userStatusSocketService).toHaveBeenCalled();
            expect(getNotifications).toHaveBeenCalled();
            expect(getChats).toHaveBeenCalled();
            expect(tokenRefreshService).toHaveBeenCalled();
        });

        it('continues initializing remaining services when one throws', async () => {
            const { WebSocketService } = await import('@/modules/websocket');
            const { useChatSocket } = await import('@/services/hook/chat/chatSocketService.js');
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

            WebSocketService.connect.mockImplementationOnce(() => {
                throw new Error('connect failed');
            });

            initializeServices();

            expect(useChatSocket).toHaveBeenCalled();
            expect(consoleSpy).toHaveBeenCalledWith(
                'Service init error (websocket):',
                expect.any(Error)
            );
            consoleSpy.mockRestore();
        });
    });

    describe('destroyServices', () => {
        it('calls destroy on services that define it', async () => {
            const { WebSocketService } = await import('@/modules/websocket');

            destroyServices();

            expect(WebSocketService.disconnect).toHaveBeenCalled();
        });
    });

    describe('registerService', () => {
        it('adds a new service to the registry', async () => {
            const newService = {
                name: 'test-service',
                init: jest.fn(),
                destroy: jest.fn(),
            };

            registerService(newService);
            initializeServices();

            expect(newService.init).toHaveBeenCalled();
        });
    });
});
