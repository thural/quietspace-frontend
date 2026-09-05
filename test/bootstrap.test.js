import { jest } from '@jest/globals';

jest.unstable_mockModule('@/api/client.js', () => ({
    __esModule: true,
    default: {
        interceptors: {
            request: { use: jest.fn() },
            response: { use: jest.fn() },
        },
    },
}));

let initializeServices, destroyServices, registerService;

beforeAll(async () => {
    jest.unstable_mockModule('@/services/socket/StompService.js', () => ({
        StompService: {
            connect: jest.fn(),
            destroy: jest.fn(),
        },
    }));

    jest.unstable_mockModule('@/services/socket/useChatSocket.js', () => ({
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
            const { StompService } = await import('@/services/socket/StompService.js');
            const { useChatSocket } = await import('@/services/socket/useChatSocket.js');
            const { NotificationService } = await import('@/modules/notification/index.js');
            const { userStatusSocketService } = await import('@/services/hook/chat/userStatusSocketService.js');
            const { getNotifications } = await import('@/services/data/useNotificationData.js');
            const { getChats } = await import('@/services/data/useChatData.js');
            const { tokenRefreshService } = await import('@/services/hook/auth/tokenRefreshService.js');

            initializeServices();

            expect(StompService.connect).toHaveBeenCalled();
            expect(useChatSocket).toHaveBeenCalled();
            expect(NotificationService.createSocketService).toHaveBeenCalled();
            expect(userStatusSocketService).toHaveBeenCalled();
            expect(getNotifications).toHaveBeenCalled();
            expect(getChats).toHaveBeenCalled();
            expect(tokenRefreshService).toHaveBeenCalled();
        });

        it('continues initializing remaining services when one throws', async () => {
            const { StompService } = await import('@/services/socket/StompService.js');
            const { useChatSocket } = await import('@/services/socket/useChatSocket.js');
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

            StompService.connect.mockImplementationOnce(() => {
                throw new Error('connect failed');
            });

            initializeServices();

            expect(useChatSocket).toHaveBeenCalled();
            expect(consoleSpy).toHaveBeenCalledWith(
                'Service init error (stomp):',
                expect.any(Error)
            );
            consoleSpy.mockRestore();
        });
    });

    describe('destroyServices', () => {
        it('calls destroy on services that define it', async () => {
            const { StompService } = await import('@/services/socket/StompService.js');

            destroyServices();

            expect(StompService.destroy).toHaveBeenCalled();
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
