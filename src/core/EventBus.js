const _legacyEvents = Object.freeze({
  USER_LOGIN: 'app:user:login',
  USER_LOGOUT: 'app:user:logout',
  AUTH_LOGIN_STARTED: 'app:auth:loginStarted',
  AUTH_LOGIN_FAILED: 'app:auth:loginFailed',
  AUTH_LOGOUT_STARTED: 'app:auth:logoutStarted',
  AUTH_ERROR: 'app:auth:error',
  POST_CREATED: 'app:post:created',
  POST_UPDATED: 'app:post:updated',
  POST_DELETED: 'app:post:deleted',
  POST_LIKE_CLICKED: 'app:post:likeClicked',
  POST_EDIT_REQUESTED: 'app:post:editRequested',
  POST_DELETE_REQUESTED: 'app:post:deleteRequested',
  COMMENT_CREATED: 'app:comment:created',
  COMMENT_DELETED: 'app:comment:deleted',
  COMMENT_LIKE_CLICKED: 'app:comment:likeClicked',
  COMMENT_REPLY_REQUESTED: 'app:comment:replyRequested',
  COMMENT_DELETE_REQUESTED: 'app:comment:deleteRequested',
  FORM_CLOSED: 'app:form:closed',
  CHAT_MESSAGE: 'app:chat:message',
  CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
  CHAT_OPENED: 'app:chat:opened',
  CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
  CHAT_MESSAGE_SEEN: 'app:chat:message:seen',
  CHAT_LEFT: 'app:chat:left',
  USER_ONLINE: 'app:user:online',
  USER_OFFLINE: 'app:user:offline',
  NOTIFICATION_RECEIVED: 'app:notification:received',
  NOTIFICATION_READ: 'app:notification:read',
  NOTIFICATION_SEEN_REQUESTED: 'app:notification:seenRequested',
  USER_FOLLOWED: 'app:user:followed',
  USER_UNFOLLOWED: 'app:user:unfollowed',
  FILE_UPLOADED: 'app:file:uploaded',
  SETTINGS_UPDATED: 'app:settings:updated',
  THEME_CHANGE: 'app:theme:change',
  ROUTE_NAVIGATE: 'app:route:navigate',
  ROUTE_BEFORE_ENTER: 'app:route:beforeEnter',
  ROUTE_AFTER_ENTER: 'app:route:afterEnter',
  STOMP_CONNECTED: 'app:stomp:connected',
  STOMP_DISCONNECTED: 'app:stomp:disconnected',
  STOMP_RECONNECTING: 'app:stomp:reconnecting',
  STOMP_STATE_CHANGED: 'app:stomp:stateChanged',
  APP_ERROR: 'app:error',
  STOMP_MESSAGE_QUEUED: 'app:stomp:messageQueued',
});

const DOMAIN_EVENTS = Object.freeze({
  auth: {
    USER_SIGNED_IN: 'auth:user:signed-in',
    USER_SIGNED_OUT: 'auth:user:signed-out',
    SESSION_REFRESHED: 'auth:session:refreshed',
    SESSION_EXPIRED: 'auth:session:expired',
  },
  chat: {
    MESSAGE: 'chat:message',
    MESSAGE_SEEN: 'chat:message:seen',
    UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
    TYPING_START: 'chat:typing:start',
    TYPING_STOP: 'chat:typing:stop',
    PRESENCE_CHANGED: 'chat:presence:changed',
  },
  feed: {
    POST_CREATED: 'feed:post:created',
    POST_UPDATED: 'feed:post:updated',
    POST_DELETED: 'feed:post:deleted',
    POST_LIKED: 'feed:post:liked',
    POST_REPOSTED: 'feed:post:reposted',
    COMMENT_CREATED: 'feed:comment:created',
    COMMENT_DELETED: 'feed:comment:deleted',
    COMMENT_LIKED: 'feed:comment:liked',
    REPOST_CREATED: 'feed:repost:created',
    REACTION_ADDED: 'feed:reaction:added',
    REACTION_REMOVED: 'feed:reaction:removed',
  },
  notification: {
    RECEIVED: 'notification:received',
    READ: 'notification:read',
    CLEARED: 'notification:cleared',
    SEEN_REQUESTED: 'notification:seen-requested',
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
  },
});

function flattenEvents(obj, prefix = '') {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flattenEvents(value, newKey));
    } else {
      result[newKey] = value;
    }
  }
  return result;
}

const FLAT_DOMAIN_EVENTS = Object.freeze(flattenEvents(DOMAIN_EVENTS));

const _customEvents = {};

const BASE_EVENTS = Object.freeze({ ..._legacyEvents, ...DOMAIN_EVENTS, ...FLAT_DOMAIN_EVENTS });

const EVENT = new Proxy(BASE_EVENTS, {
  get(target, prop) {
    if (prop in _customEvents) return _customEvents[prop];
    return target[prop];
  },
  has(target, prop) {
    return prop in _customEvents || prop in target;
  },
  ownKeys() {
    return [...Object.keys(BASE_EVENTS), ...Object.keys(_customEvents)];
  },
  getOwnPropertyDescriptor(target, prop) {
    if (prop in _customEvents) {
      return { configurable: true, enumerable: true, value: _customEvents[prop] };
    }
    return Object.getOwnPropertyDescriptor(target, prop);
  },
});

function registerEvent(key, value) {
  _customEvents[key] = value;
}

function getAllEvents() {
  return { ...BASE_EVENTS, ..._customEvents };
}

const MAX_EVENT_PAYLOAD_SIZE = 1024;

function isLargePayload(detail) {
  if (detail === null || detail === undefined) return false;
  if (typeof detail === 'string') return detail.length > MAX_EVENT_PAYLOAD_SIZE;
  try {
    const size = new Blob([JSON.stringify(detail)]).size;
    return size > MAX_EVENT_PAYLOAD_SIZE;
  } catch {
    return false;
  }
}

const DEV_VALIDATION = process.env.NODE_ENV === 'development';

// Lazy-load domain event schemas for dev-mode validation
let _domainEventSchemas = null;
async function getDomainEventSchemas() {
  if (_domainEventSchemas) return _domainEventSchemas;
  
  try {
    const [
      { CHAT_EVENT_PAYLOADS },
      { FEED_EVENT_PAYLOADS },
      { AUTH_EVENT_PAYLOADS },
      { NOTIFICATION_EVENT_PAYLOADS },
      { PROFILE_EVENT_PAYLOADS },
      { SEARCH_EVENT_PAYLOADS },
      { SETTINGS_EVENT_PAYLOADS },
    ] = await Promise.all([
      import('@/domains/chat'),
      import('@/domains/feed'),
      import('@/domains/auth'),
      import('@/domains/notification'),
      import('@/domains/profile'),
      import('@/domains/search'),
      import('@/domains/settings'),
    ]);
    
    _domainEventSchemas = {
      ...(CHAT_EVENT_PAYLOADS || {}),
      ...(FEED_EVENT_PAYLOADS || {}),
      ...(AUTH_EVENT_PAYLOADS || {}),
      ...(NOTIFICATION_EVENT_PAYLOADS || {}),
      ...(PROFILE_EVENT_PAYLOADS || {}),
      ...(SEARCH_EVENT_PAYLOADS || {}),
      ...(SETTINGS_EVENT_PAYLOADS || {}),
    };
  } catch {
    _domainEventSchemas = {};
  }
  return _domainEventSchemas;
}

let _schemasLoaded = false;
async function ensureSchemasLoaded() {
  if (!_schemasLoaded) {
    await getDomainEventSchemas();
    _schemasLoaded = true;
  }
}

// Reference to the loaded schemas for validation
let DOMAIN_EVENT_SCHEMAS = {};
Object.defineProperty(globalThis, 'DOMAIN_EVENT_SCHEMAS', {
  get() { return _domainEventSchemas; },
  configurable: true,
});

function validatePayload(payload, schema) {
  if (!schema) return true;
  try {
    if (typeof schema === 'object' && schema !== null) {
      if (payload === null || payload === undefined) {
        console.warn('[EventBus] Payload is null/undefined but schema expects object');
        return false;
      }
      if (typeof payload !== 'object') {
        console.warn('[EventBus] Payload is not an object');
        return false;
      }
    }
    return true;
  } catch (err) {
    console.warn('[EventBus] Payload validation error:', err);
    return false;
  }
}

function emit(eventName, detail = {}) {
  if (isLargePayload(detail)) {
    console.warn(
      `[EventBus] Payload for "${eventName}" exceeds ${MAX_EVENT_PAYLOAD_SIZE} bytes. ` +
      `Store large data in L1 Global State and emit only IDs/metadata.`
    );
  }

  // Dev-mode schema validation (async, non-blocking)
  if (DEV_VALIDATION) {
    ensureSchemasLoaded().then(() => {
      const schema = DOMAIN_EVENT_SCHEMAS[eventName];
      if (schema && !validatePayload(detail, schema)) {
        console.warn(`[EventBus] Invalid payload for ${eventName}:`, detail);
      }
    });
  }

  document.dispatchEvent(new CustomEvent(eventName, { detail }));
}

function on(eventName, handler) {
  document.addEventListener(eventName, handler);
  return () => document.removeEventListener(eventName, handler);
}

function once(eventName, handler) {
  const wrapper = (e) => {
    document.removeEventListener(eventName, wrapper);
    handler(e);
  };
  document.addEventListener(eventName, wrapper);
  return () => document.removeEventListener(eventName, wrapper);
}

function emitTyped(eventName, detail, schema) {
  if (schema && !schema.safeParse(detail).success) {
    console.warn(`[EventBus] Invalid payload for ${eventName}`, schema.safeParse(detail).error);
    return;
  }
  return emit(eventName, detail);
}

function createScopedEmitter() {
  const unsubscribers = [];
  return {
    on(eventName, handler) { unsubscribers.push(on(eventName, handler)); },
    once(eventName, handler) { unsubscribers.push(once(eventName, handler)); },
    destroy() { unsubscribers.forEach(fn => fn()); unsubscribers.length = 0; },
  };
}

function onTyped(eventName, handler) {
  if (typeof handler !== 'function') {
    throw new Error('[EventBus] onTyped: handler must be a function');
  }
  return on(eventName, handler);
}

function waitFor(eventName, { timeout = 5000, predicate = () => true } = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      unsub();
      reject(new Error(`[EventBus] Timeout waiting for ${String(eventName)}`));
    }, timeout);
    const handler = (e) => {
      if (predicate(e.detail)) {
        clearTimeout(timer);
        resolve(e.detail);
      }
    };
    const unsub = on(eventName, handler);
  });
}

function listEvents() { return Object.keys(getAllEvents()); }

export { EVENT, emit, on, once, registerEvent, getAllEvents, emitTyped, onTyped, createScopedEmitter, waitFor, listEvents };
export { EventBus } from './events/DomainEvents.js';
export { DOMAIN_EVENTS, FLAT_DOMAIN_EVENTS };