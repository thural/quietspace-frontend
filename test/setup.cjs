// Jest setup file (CommonJS) - mock modules that have side effects on import

// Mock EventBus to avoid document.dispatchEvent issues in test environment
const mockEventBus = {
  EVENT: {
    auth: {
      USER_SIGNED_IN: 'auth:user:signed-in',
      USER_SIGNED_OUT: 'auth:user:signed-out',
      SESSION_REFRESHED: 'auth:session:refreshed',
      SESSION_EXPIRED: 'auth:session:expired',
    },
    chat: {
      MESSAGE: 'chat:message',
      MESSAGE_SEEN: 'chat:message:seen',
      MESSAGE_DELETED: 'chat:message:deleted',
      MESSAGE_RECONCILED: 'chat:message:reconciled',
      UNREAD_COUNT_CHANGED: 'chat:unread-count:changed',
      TYPING_START: 'chat:typing:start',
      TYPING_STOP: 'chat:typing:stop',
      PRESENCE_CHANGED: 'chat:presence:changed',
      CHAT_JOINED: 'chat:joined',
      CHAT_LEFT: 'chat:left',
      MESSAGE_RECEIVED: 'chat:message:received',
    },
    feed: {
      POST_CREATED: 'feed:post:created',
      POST_UPDATED: 'feed:post:updated',
      POST_DELETED: 'feed:post:deleted',
      POST_LIKED: 'feed:post:liked',
      POST_REPOSTED: 'feed:post:reposted',
      COMMENT_CREATED: 'feed:comment:created',
      COMMENT_DELETED: 'feed:comment:deleted',
      REACTION_ADDED: 'feed:reaction:added',
      REACTION_REMOVED: 'feed:reaction:removed',
      REPOST_CREATED: 'feed:repost:created',
    },
    notification: {
      RECEIVED: 'notification:received',
      READ: 'notification:read',
      CLEARED: 'notification:cleared',
      SEEN_REQUESTED: 'notification:seen-requested',
      DLQ_ENTRY_ADDED: 'system:dlq:entry-added',
    },
    profile: {
      UPDATED: 'profile:updated',
      AVATAR_CHANGED: 'profile:avatar:changed',
      FOLLOWED: 'profile:followed',
      UNFOLLOWED: 'profile:unfollowed',
    },
    search: {
      QUERY_CHANGED: 'search:query:changed',
      RESULTS_UPDATED: 'search:results:updated',
    },
    settings: {
      THEME_CHANGED: 'settings:theme:changed',
      UPDATED: 'settings:updated',
    },
    system: {
      APP_OFFLINE: 'system:app:offline',
      APP_ONLINE: 'system:app:online',
      WS_RECONNECTING: 'system:ws:reconnecting',
      WS_CONNECTED: 'system:ws:connected',
      WS_DISCONNECTED: 'system:ws:disconnected',
      ERROR: 'system:error',
      DLQ_ENTRY_ADDED: 'system:dlq:entry-added',
    },
  },
  emit: jest.fn(),
  on: jest.fn(() => () => {}),
  once: jest.fn(() => () => {}),
  emitTyped: jest.fn(),
  onTyped: jest.fn(() => () => {}),
  createScopedEmitter: () => ({ on: jest.fn(), once: jest.fn(), destroy: jest.fn() }),
  waitFor: jest.fn(),
  listEvents: () => [],
  getAllEvents: () => ({}),
  registerEvent: jest.fn(),
  EventBus: { emit: jest.fn(), on: jest.fn(() => () => {}), once: jest.fn(() => () => {}) },
};

global.EventBus = mockEventBus.EventBus;
global.EVENT = mockEventBus.EVENT;
global.emit = mockEventBus.emit;
global.on = mockEventBus.on;
global.once = mockEventBus.once;
global.emitTyped = mockEventBus.emitTyped;
global.onTyped = mockEventBus.onTyped;
global.createScopedEmitter = mockEventBus.createScopedEmitter;
global.waitFor = mockEventBus.waitFor;
global.listEvents = mockEventBus.listEvents;
global.getAllEvents = mockEventBus.getAllEvents;
global.registerEvent = mockEventBus.registerEvent;

// Mock modules that use document/window
global.WebSocketService = {
  isConnected: false,
  connect: jest.fn(),
  disconnect: jest.fn(),
  subscribe: jest.fn(),
  unsubscribe: jest.fn(),
  send: jest.fn(),
  onConnectionChange: jest.fn(),
};

global.STOMP_DESTINATIONS = {
  SUB_CHAT_EVENT: (id) => `/user/${id}/private/chat`,
  SUB_CHAT_MESSAGE: (id) => `/user/${id}/private/chat/message`,
  SUB_ERROR: (id) => `/user/${id}/private/error`,
  SUB_NOTIFICATIONS: (id) => `/user/${id}/private/notifications`,
  SUB_NOTIFICATIONS_EVENT: (id) => `/user/${id}/private/notifications/event`,
  SUB_USER_PRESENCE: (id) => `/user/${id}/private/presence`,
  CHAT_SEND: '/app/chat/send',
  CHAT_DELETE: '/app/chat/delete',
  CHAT_SEEN: '/app/chat/seen',
  CHAT_JOIN: '/app/chat/join',
  CHAT_LEAVE: '/app/chat/leave',
  USER_SET_STATUS: '/app/user/status',
  USER_ONLINE_USERS: '/app/user/online',
};

// Mock useStompStore
global.useStompStore = { getState: () => ({ clientContext: { subscribe: jest.fn(), isClientConnected: false } }) };

// Mock modules that use document/window
global.escapeHtml = (s) => s;
global.createElement = jest.fn();

// Mock localStorage/sessionStorage
global.localStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.sessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

// Mock fetch
global.fetch = jest.fn();

// Mock BroadcastChannel for multi-tab session sync
global.BroadcastChannel = class BroadcastChannel {
  constructor(name) {
    this.name = name;
    this.onmessage = null;
  }
  postMessage(message) {
    // No-op in test environment
  }
  close() {
    // No-op
  }
};

// Polyfill TextEncoder for HaveIBeenPwnedService
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder } = require('util');
  global.TextEncoder = TextEncoder;
}

// Mock crypto.subtle for HaveIBeenPwnedService
if (typeof global.crypto === 'undefined') {
  global.crypto = {};
}
if (typeof global.crypto.subtle === 'undefined') {
  global.crypto.subtle = {
    digest: jest.fn().mockResolvedValue(new ArrayBuffer(20)), // SHA-1 = 20 bytes
  };
}