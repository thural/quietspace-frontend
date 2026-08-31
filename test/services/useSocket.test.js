import { jest } from '@jest/globals';

let createClient, openConnection, disconnect, sendMessage, subscribe, subscribeWithId, unsubscribe;

beforeAll(async () => {
    jest.unstable_mockModule('sockjs-client', () => ({
        default: jest.fn(() => ({})),
    }));
    jest.unstable_mockModule('stompjs', () => ({
        over: jest.fn(() => ({})),
    }));

    const mod = await import('@/services/socket/useSocket.js');
    createClient = mod.createClient;
    openConnection = mod.openConnection;
    disconnect = mod.disconnect;
    sendMessage = mod.sendMessage;
    subscribe = mod.subscribe;
    subscribeWithId = mod.subscribeWithId;
    unsubscribe = mod.unsubscribe;
});

describe('useSocket helpers', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('createClient', () => {
        it('creates a STOMP client from a SockJS socket', async () => {
            const SockJS = (await import('sockjs-client')).default;
            const { over } = await import('stompjs');
            SockJS.mockReturnValueOnce({ socket: true });
            const mockOverReturn = { client: true };
            over.mockReturnValueOnce(mockOverReturn);

            const client = createClient('/ws');

            expect(SockJS).toHaveBeenCalledWith('/ws');
            expect(over).toHaveBeenCalledWith({ socket: true });
            expect(client).toEqual({ client: true });
        });

        it('defaults the URL to /ws', async () => {
            const SockJS = (await import('sockjs-client')).default;
            const { over } = await import('stompjs');
            SockJS.mockReturnValueOnce({ socket: true });
            over.mockReturnValueOnce({});

            createClient();

            expect(SockJS).toHaveBeenCalledWith('/ws');
        });

        it('propagates errors from the SockJS constructor', async () => {
            const SockJS = (await import('sockjs-client')).default;
            SockJS.mockImplementationOnce(() => { throw new Error('socket failed'); });

            expect(() => createClient()).toThrow('socket failed');
        });
    });

    describe('openConnection', () => {
        it('calls client.connect with headers and callbacks', () => {
            const mockConnect = jest.fn();
            const client = { connect: mockConnect };

            openConnection(client, { Authorization: 'Bearer token' }, jest.fn(), jest.fn());

            expect(mockConnect).toHaveBeenCalledWith(
                { Authorization: 'Bearer token' },
                expect.any(Function),
                expect.any(Function)
            );
        });

        it('invokes onConnectCallback when connection succeeds', () => {
            const mockConnect = jest.fn((_headers, onConnect) => onConnect({ command: 'CONNECTED' }));
            const client = { connect: mockConnect };
            const onConnect = jest.fn();

            openConnection(client, {}, onConnect);

            expect(onConnect).toHaveBeenCalledWith({ command: 'CONNECTED' });
        });

        it('invokes onErrorCallback when connection fails', () => {
            const mockConnect = jest.fn((_headers, _onConnect, onError) => onError('connection failed'));
            const client = { connect: mockConnect };
            const onError = jest.fn();

            openConnection(client, {}, undefined, onError);

            expect(onError).toHaveBeenCalledWith('connection failed');
        });

        it('does not crash when callbacks are missing', () => {
            const mockConnect = jest.fn();
            const client = { connect: mockConnect };

            expect(() => openConnection(client, {})).not.toThrow();
        });

        it('propagates errors thrown by client.connect', () => {
            const mockConnect = jest.fn(() => { throw new Error('connect failed'); });
            const client = { connect: mockConnect };

            expect(() => openConnection(client, {})).toThrow('connect failed');
        });
    });

    describe('disconnect', () => {
        it('calls client.disconnect and invokes the callback', () => {
            const mockDisconnect = jest.fn((cb) => cb());
            const client = { disconnect: mockDisconnect };
            const onDisconnect = jest.fn();

            disconnect(client, onDisconnect);

            expect(mockDisconnect).toHaveBeenCalledWith(expect.any(Function));
            expect(onDisconnect).toHaveBeenCalled();
        });

        it('does not crash when no callback is provided', () => {
            const mockDisconnect = jest.fn((cb) => cb && cb());
            const client = { disconnect: mockDisconnect };

            expect(() => disconnect(client)).not.toThrow();
        });

        it('propagates errors thrown by client.disconnect', () => {
            const mockDisconnect = jest.fn(() => { throw new Error('disconnect failed'); });
            const client = { disconnect: mockDisconnect };

            expect(() => disconnect(client)).toThrow('disconnect failed');
        });
    });

    describe('sendMessage', () => {
        it('calls client.send with destination, headers, and JSON body', () => {
            const mockSend = jest.fn();
            const client = { send: mockSend };

            sendMessage(client, '/topic/chat', { text: 'hello' }, { priority: 'high' });

            expect(mockSend).toHaveBeenCalledWith('/topic/chat', { priority: 'high' }, JSON.stringify({ text: 'hello' }));
        });

        it('defaults headers to an empty object', () => {
            const mockSend = jest.fn();
            const client = { send: mockSend };

            sendMessage(client, '/topic/chat', { text: 'hi' });

            expect(mockSend).toHaveBeenCalledWith('/topic/chat', {}, JSON.stringify({ text: 'hi' }));
        });

        it('propagates errors thrown by client.send', () => {
            const mockSend = jest.fn(() => { throw new Error('send failed'); });
            const client = { send: mockSend };

            expect(() => sendMessage(client, '/topic/chat', {})).toThrow('send failed');
        });
    });

    describe('subscribe', () => {
        it('calls client.subscribe and parses JSON body', () => {
            const mockSubscribe = jest.fn((_dest, callback) => callback({ body: JSON.stringify({ id: 'm1' }) }));
            const client = { subscribe: mockSubscribe };
            const callback = jest.fn();

            subscribe(client, '/topic/chat', callback);

            expect(mockSubscribe).toHaveBeenCalledWith('/topic/chat', expect.any(Function));
            expect(callback).toHaveBeenCalledWith({ id: 'm1' });
        });

        it('logs parse errors without crashing', () => {
            const mockSubscribe = jest.fn((_dest, callback) => callback({ body: 'not-json' }));
            const client = { subscribe: mockSubscribe };
            const callback = jest.fn();
            const logSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

            subscribe(client, '/topic/chat', callback);

            expect(callback).not.toHaveBeenCalled();
            expect(logSpy).toHaveBeenCalled();
            logSpy.mockRestore();
        });

        it('propagates errors thrown by client.subscribe', () => {
            const mockSubscribe = jest.fn(() => { throw new Error('subscribe failed'); });
            const client = { subscribe: mockSubscribe };

            expect(() => subscribe(client, '/topic/chat', jest.fn())).toThrow('subscribe failed');
        });
    });

    describe('subscribeWithId', () => {
        it('calls client.subscribe with the subscription ID', () => {
            const mockSubscribe = jest.fn();
            const client = { subscribe: mockSubscribe };

            subscribeWithId(client, '/topic/chat', jest.fn(), 'sub-1');

            expect(mockSubscribe).toHaveBeenCalledWith('/topic/chat', expect.any(Function), { id: 'sub-1' });
        });

        it('parses JSON body and invokes callback', () => {
            const mockSubscribe = jest.fn((_dest, callback) => callback({ body: JSON.stringify({ id: 'm1' }) }));
            const client = { subscribe: mockSubscribe };
            const callback = jest.fn();

            subscribeWithId(client, '/topic/chat', callback, 'sub-1');

            expect(callback).toHaveBeenCalledWith({ id: 'm1' });
        });
    });

    describe('unsubscribe', () => {
        it('calls client.unsubscribe with the subscription ID', () => {
            const mockUnsubscribe = jest.fn();
            const client = { unsubscribe: mockUnsubscribe };

            unsubscribe(client, 'sub-1');

            expect(mockUnsubscribe).toHaveBeenCalledWith('sub-1');
        });

        it('propagates errors thrown by client.unsubscribe', () => {
            const mockUnsubscribe = jest.fn(() => { throw new Error('unsubscribe failed'); });
            const client = { unsubscribe: mockUnsubscribe };

            expect(() => unsubscribe(client, 'sub-1')).toThrow('unsubscribe failed');
        });
    });
});
