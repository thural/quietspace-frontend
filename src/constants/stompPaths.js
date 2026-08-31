export const STOMP_DESTINATIONS = Object.freeze({
  // Chat
  CHAT_SEND: '/app/private/chat',
  CHAT_DELETE: '/app/private/chat/delete',
  CHAT_SEEN: '/app/private/chat/seen',
  CHAT_JOIN: '/app/private/chat/join',
  CHAT_LEAVE: '/app/private/chat/leave',

  // User status
  USER_SET_STATUS: '/app/user/setOnlineStatus',
  USER_ONLINE_USERS: '/app/user/onlineUsers',

  // Notifications
  NOTIFICATION_SEEN: '/app/private/notifications/seen',

  // Subscriptions (template paths — use with userId)
  SUB_CHAT_EVENT: (userId) => `/user/${userId}/private/chat/event`,
  SUB_CHAT_MESSAGE: (userId) => `/user/${userId}/private/chat`,
  SUB_ERROR: (userId) => `/user/${userId}/error`,
  SUB_NOTIFICATIONS: (userId) => `/user/${userId}/private/notifications`,
  SUB_NOTIFICATIONS_EVENT: (userId) => `/user/${userId}/private/notifications/event`,
  SUB_USER_PRESENCE: (userId) => `/user/${userId}/public`,
});
