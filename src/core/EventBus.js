const _builtinEvents = Object.freeze({
  // Auth
  USER_LOGIN: 'app:user:login',
  USER_LOGOUT: 'app:user:logout',
  AUTH_LOGIN_STARTED: 'app:auth:loginStarted',
  AUTH_LOGIN_FAILED: 'app:auth:loginFailed',
  AUTH_LOGOUT_STARTED: 'app:auth:logoutStarted',
  AUTH_ERROR: 'app:auth:error',

  // Posts
  POST_CREATED: 'app:post:created',
  POST_UPDATED: 'app:post:updated',
  POST_DELETED: 'app:post:deleted',
  POST_LIKE_CLICKED: 'app:post:likeClicked',
  POST_EDIT_REQUESTED: 'app:post:editRequested',
  POST_DELETE_REQUESTED: 'app:post:deleteRequested',

     // Comments
  COMMENT_CREATED: 'app:comment:created',
  COMMENT_DELETED: 'app:comment:deleted',
  COMMENT_LIKE_CLICKED: 'app:comment:likeClicked',
  COMMENT_REPLY_REQUESTED: 'app:comment:replyRequested',
  COMMENT_DELETE_REQUESTED: 'app:comment:deleteRequested',

   // Forms
  FORM_CLOSED: 'app:form:closed',

  // Chat
  CHAT_MESSAGE: 'app:chat:message',
  CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
  CHAT_OPENED: 'app:chat:opened',
  CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
  CHAT_MESSAGE_SEEN: 'app:chat:message:seen',
  CHAT_LEFT: 'app:chat:left',
  USER_ONLINE: 'app:user:online',
  USER_OFFLINE: 'app:user:offline',

  // Notifications
  NOTIFICATION_RECEIVED: 'app:notification:received',
  NOTIFICATION_READ: 'app:notification:read',
  NOTIFICATION_SEEN_REQUESTED: 'app:notification:seenRequested',

  // User actions
  USER_FOLLOWED: 'app:user:followed',
  USER_UNFOLLOWED: 'app:user:unfollowed',

  // Files
  FILE_UPLOADED: 'app:file:uploaded',

  // Settings
  SETTINGS_UPDATED: 'app:settings:updated',
  THEME_CHANGE: 'app:theme:change',

  // Routing
  ROUTE_NAVIGATE: 'app:route:navigate',
  ROUTE_BEFORE_ENTER: 'app:route:beforeEnter',
  ROUTE_AFTER_ENTER: 'app:route:afterEnter',

  // WebSocket
  STOMP_CONNECTED: 'app:stomp:connected',
  STOMP_DISCONNECTED: 'app:stomp:disconnected',
  STOMP_RECONNECTING: 'app:stomp:reconnecting',
  STOMP_STATE_CHANGED: 'app:stomp:stateChanged',

  // Error handling
  APP_ERROR: 'app:error',

  // Offline queue
  STOMP_MESSAGE_QUEUED: 'app:stomp:messageQueued',
});

const _customEvents = {};

/**
 * Read-only EVENT constant — built-in events merged with custom events.
 * Use registerEvent() to add new events at runtime.
 */
const EVENT = new Proxy(_builtinEvents, {
  get(target, prop) {
    if (prop in _customEvents) return _customEvents[prop];
    return target[prop];
  },
  has(target, prop) {
    return prop in _customEvents || prop in target;
  },
  ownKeys() {
    return [...Object.keys(_builtinEvents), ...Object.keys(_customEvents)];
  },
  getOwnPropertyDescriptor(target, prop) {
    if (prop in _customEvents) {
      return { configurable: true, enumerable: true, value: _customEvents[prop] };
    }
    return Object.getOwnPropertyDescriptor(target, prop);
  },
});

/**
 * Register a custom event constant.
 * Plugins and extensions use this to define new event names.
 *
 * @param {string} key - The event key (e.g. 'MY_PLUGIN_EVENT')
 * @param {string} value - The event string (e.g. 'app:my-plugin:event')
 */
function registerEvent(key, value) {
  _customEvents[key] = value;
}

/**
 * Get all registered events (built-in + custom).
 * @returns {object}
 */
function getAllEvents() {
  return { ..._builtinEvents, ..._customEvents };
}

/**
 * Maximum payload size for EventBus emissions (in bytes).
 * Larger payloads should be stored in L1 Global State and referenced by ID.
 */
const MAX_EVENT_PAYLOAD_SIZE = 1024; // 1KB

/**
 * Check if an object is a large payload that should be stored in L1.
 * @param {*} detail - The payload to check
 * @returns {boolean} True if payload is too large
 */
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

/**
 * Dispatch a CustomEvent on the document.
 * Enforces payload size limit to prevent invisible dependencies and race conditions.
 *
 * @param {string} eventName - The event name (use EVENT constants)
 * @param {*} detail - Event payload (must be < 1KB)
 */
function emit(eventName, detail = {}) {
  if (isLargePayload(detail)) {
    console.warn(
      `[EventBus] Payload for "${eventName}" exceeds ${MAX_EVENT_PAYLOAD_SIZE} bytes. ` +
      `Store large data in L1 Global State and emit only IDs/metadata.`
    );
  }
  document.dispatchEvent(new CustomEvent(eventName, { detail }));
}

/**
 * Subscribe to a CustomEvent on the document.
 *
 * @param {string} eventName - The event name
 * @param {function(CustomEvent): void} handler - Event handler
 * @returns {function(): void} Unsubscribe function
 */
function on(eventName, handler) {
  document.addEventListener(eventName, handler);
  return () => document.removeEventListener(eventName, handler);
}

/**
 * Subscribe to a CustomEvent, auto-removing after first call.
 *
 * @param {string} eventName - The event name
 * @param {function(CustomEvent): void} handler - Event handler
 * @returns {function(): void} Unsubscribe function
 */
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

export { EVENT, emit, on, once, registerEvent, getAllEvents, emitTyped, createScopedEmitter, waitFor, listEvents };
