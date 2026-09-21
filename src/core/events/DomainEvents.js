export const EVENT = Object.freeze({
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
    UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
    TYPING_START: 'chat:typing:start',
    TYPING_STOP: 'chat:typing:stop',
    PRESENCE_CHANGED: 'chat:presence:changed',
    CHAT_JOINED: 'chat:joined',
    CHAT_LEFT: 'chat:left',
  },
  feed: {
    POST_CREATED: 'feed:post:created',
    POST_UPDATED: 'feed:post:updated',
    POST_DELETED: 'feed:post:deleted',
    POST_RECONCILED: 'feed:post:reconciled',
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
    DLQ_ENTRY_ADDED: 'system:dlq:entry-added',
  },
});

/**
 * @typedef {Object} AuthUserSignedInPayload
 * @property {string} userId
 * @property {string} email
 * @property {Object} permissions
 */

/**
 * @typedef {Object} AuthUserSignedOutPayload
 * @property {string} userId
 * @property {number} timestamp
 */

/**
 * @typedef {Object} ChatMessagePayload
 * @property {string} messageId
 * @property {string} chatId
 * @property {string} senderId
 * @property {string} content
 * @property {number} timestamp
 * @property {boolean} isOptimistic
 */

/**
 * @typedef {Object} ChatMessageSeenPayload
 * @property {string} messageId
 * @property {string} chatId
 * @property {string} userId
 */

/**
 * @typedef {Object} ChatUnreadCountChangedPayload
 * @property {string} chatId
 * @property {number} count
 */

/**
 * @typedef {Object} ChatTypingPayload
 * @property {string} chatId
 * @property {string} userId
 */

/**
 * @typedef {Object} ChatPresenceChangedPayload
 * @property {string} userId
 * @property {boolean} isOnline
 */

/**
 * @typedef {Object} ChatMessageDeletedPayload
 * @property {string} messageId
 * @property {string} chatId
 * @property {boolean} isSelf
 */

/**
 * @typedef {Object} ChatJoinedPayload
 * @property {string} chatId
 * @property {string} userId
 */

/**
 * @typedef {Object} ChatLeftPayload
 * @property {string} chatId
 * @property {string} userId
 */

/**
 * @typedef {Object} ChatMessageReconciledPayload
 * @property {string} messageId
 * @property {string} tempId
 * @property {string} chatId
 */

/**
 * @typedef {Object} FeedPostReconciledPayload
 * @property {string} postId
 * @property {string} tempId
 */

/**
 * @typedef {Object} SystemDlqEntryAddedPayload
 * @property {string} mutationId
 * @property {string} type
 * @property {string} message
 * @property {number} status
 * @property {string} domainName
 * @property {number} timestamp
 */

/**
 * @typedef {Object} FeedPostCreatedPayload
 * @property {string} postId
 * @property {string} authorId
 * @property {boolean} isOptimistic
 */

/**
 * @typedef {Object} FeedPostDeletedPayload
 * @property {string} postId
 * @property {string} authorId
 */

/**
 * @typedef {Object} FeedReactionPayload
 * @property {string} postId
 * @property {string} reactionType
 * @property {string} userId
 */

/**
 * @typedef {Object} NotificationReceivedPayload
 * @property {string} notificationId
 * @property {string} type
 * @property {string} title
 * @property {string} body
 * @property {Object} data
 */

/**
 * @typedef {Object} ProfileUpdatedPayload
 * @property {string} userId
 * @property {Object} changes
 */

/**
 * @typedef {Object} SearchQueryChangedPayload
 * @property {string} query
 * @property {string} type
 */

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

export const FLAT_EVENTS = Object.freeze(flattenEvents(EVENT));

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

function emit(eventName, detail = {}) {
  if (isLargePayload(detail)) {
    console.warn(
      `[EventBus] Payload for "${eventName}" exceeds ${MAX_EVENT_PAYLOAD_SIZE} bytes. ` +
      `Store large data in L1 Global State and emit only IDs/metadata.`
    );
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

function getAllEvents() {
  return { ...FLAT_EVENTS };
}

function registerEvent(_key, _value) {
  console.warn('[DomainEvents] registerEvent is deprecated, use FLAT_EVENTS directly');
}

const onTyped = on;

const EventBus = {
  emit,
  on,
  once,
  emitTyped,
  onTyped: on,
  onceTyped: once,
  createScopedEmitter,
  waitFor,
  listEvents,
  getAllEvents,
  registerEvent,
};

export { EventBus, onTyped, emitTyped, on, once, waitFor, createScopedEmitter };
export default EVENT;