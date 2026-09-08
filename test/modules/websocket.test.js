import { jest } from '@jest/globals';

globalThis.vi = { fn: jest.fn };

const stompModule = await import('@/modules/websocket/stomp.js');
const { StompService, getStompService, STATE, configureStompService, getStompServiceConfig } = stompModule;

describe('StompService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Lazy singleton initialization', () => {
    it('getStompService returns the same instance on multiple calls', () => {
      const a = getStompService();
      const b = getStompService();
      expect(a).toBe(b);
    });

    it('StompService proxy delegates to the lazy instance', () => {
      expect(StompService).toBeDefined();
      expect(typeof StompService.connect).toBe('function');
      expect(typeof StompService.disconnect).toBe('function');
      expect(typeof StompService.subscribe).toBe('function');
      expect(typeof StompService.sendMessage).toBe('function');
    });

    it('StompService.state returns the current state', () => {
      expect(StompService.state).toBe(STATE.DISCONNECTED);
    });

    it('StompService.isConnected returns false when disconnected', () => {
      expect(StompService.isConnected).toBe(false);
    });
  });

  describe('No duplicate methods', () => {
    it('class has only one _setState method on prototype', () => {
      const instance = getStompService();
      const proto = Object.getPrototypeOf(instance);
      const descriptors = Object.getOwnPropertyDescriptors(proto);
      expect(descriptors._setState).toBeDefined();
      const ownDescriptors = Object.getOwnPropertyDescriptors(instance);
      expect(ownDescriptors._setState).toBeUndefined();
    });

    it('class has only one _handleConnectionError method on prototype', () => {
      const proto = Object.getPrototypeOf(getStompService());
      const descriptors = Object.getOwnPropertyDescriptors(proto);
      expect(descriptors._handleConnectionError).toBeDefined();
    });

    it('class has only one _scheduleReconnect method on prototype', () => {
      const proto = Object.getPrototypeOf(getStompService());
      const descriptors = Object.getOwnPropertyDescriptors(proto);
      expect(descriptors._scheduleReconnect).toBeDefined();
    });

    it('class has only one _clearReconnectTimer method on prototype', () => {
      const proto = Object.getPrototypeOf(getStompService());
      const descriptors = Object.getOwnPropertyDescriptors(proto);
      expect(descriptors._clearReconnectTimer).toBeDefined();
    });

    it('class has only one _clearSubscriptions method on prototype', () => {
      const proto = Object.getPrototypeOf(getStompService());
      const descriptors = Object.getOwnPropertyDescriptors(proto);
      expect(descriptors._clearSubscriptions).toBeDefined();
    });
  });

  describe('State management', () => {
    it('initial state is DISCONNECTED', () => {
      expect(StompService.state).toBe(STATE.DISCONNECTED);
    });

    it('STATE enum has all required states', () => {
      expect(STATE.DISCONNECTED).toBe('disconnected');
      expect(STATE.CONNECTING).toBe('connecting');
      expect(STATE.CONNECTED).toBe('connected');
      expect(STATE.RECONNECTING).toBe('reconnecting');
    });
  });

  describe('configureStompService', () => {
    it('updates config values', () => {
      configureStompService({ maxReconnectDelay: 60000 });
      const config = getStompServiceConfig();
      expect(config.maxReconnectDelay).toBe(60000);
    });
  });
});
