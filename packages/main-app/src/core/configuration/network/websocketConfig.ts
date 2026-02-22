/**
 * WebSocket Configuration
 *
 * Project-specific WebSocket settings extracted from core-websocket module.
 * Provides centralized WebSocket configuration for different environments.
 */

export interface WebSocketConfig {
  url: string;
  reconnectInterval: number;
  maxReconnectAttempts: number;
  timeout: number;
  protocols?: string[];
  messageTypes: {
    heartbeat: string;
    ping: string;
    pong: string;
    error: string;
    chat: {
      message: string;
      typing: string;
      onlineStatus: string;
      readReceipt: string;
    };
    notification: {
      push: string;
      seen: string;
      dismissed: string;
    };
    feed: {
      update: string;
      create: string;
      delete: string;
      like: string;
      comment: string;
    };
    search: {
      query: string;
      results: string;
      suggestions: string;
    };
    user: {
      online: string;
      offline: string;
      statusUpdate: string;
    };
  };
}

export const QUIET_SPACE_WEBSOCKET_CONFIG: Record<string, WebSocketConfig> = {
  development: {
    url: 'ws://localhost:3001/ws',
    reconnectInterval: 1000,
    maxReconnectAttempts: 3,
    timeout: 5000,
    protocols: ['v1.stomp'],
    messageTypes: {
      heartbeat: 'heartbeat',
      ping: 'ping',
      pong: 'pong',
      error: 'error',
      chat: {
        message: 'message',
        typing: 'typing',
        onlineStatus: 'online_status',
        readReceipt: 'read_receipt'
      },
      notification: {
        push: 'push',
        seen: 'seen',
        dismissed: 'dismissed'
      },
      feed: {
        update: 'update',
        create: 'create',
        delete: 'delete',
        like: 'like',
        comment: 'comment'
      },
      search: {
        query: 'query',
        results: 'results',
        suggestions: 'suggestions'
      },
      user: {
        online: 'user_online',
        offline: 'user_offline',
        statusUpdate: 'status_update'
      }
    }
  },
  staging: {
    url: 'wss://api-staging.quietspace.com/ws',
    reconnectInterval: 3000,
    maxReconnectAttempts: 5,
    timeout: 10000,
    protocols: ['v1.stomp'],
    messageTypes: {
      heartbeat: 'heartbeat',
      ping: 'ping',
      pong: 'pong',
      error: 'error',
      chat: {
        message: 'message',
        typing: 'typing',
        onlineStatus: 'online_status',
        readReceipt: 'read_receipt'
      },
      notification: {
        push: 'push',
        seen: 'seen',
        dismissed: 'dismissed'
      },
      feed: {
        update: 'update',
        create: 'create',
        delete: 'delete',
        like: 'like',
        comment: 'comment'
      },
      search: {
        query: 'query',
        results: 'results',
        suggestions: 'suggestions'
      },
      user: {
        online: 'user_online',
        offline: 'user_offline',
        statusUpdate: 'status_update'
      }
    }
  },
  production: {
    url: 'wss://api.quietspace.com/ws',
    reconnectInterval: 3000,
    maxReconnectAttempts: 5,
    timeout: 10000,
    protocols: ['v1.stomp'],
    messageTypes: {
      heartbeat: 'heartbeat',
      ping: 'ping',
      pong: 'pong',
      error: 'error',
      chat: {
        message: 'message',
        typing: 'typing',
        onlineStatus: 'online_status',
        readReceipt: 'read_receipt'
      },
      notification: {
        push: 'push',
        seen: 'seen',
        dismissed: 'dismissed'
      },
      feed: {
        update: 'update',
        create: 'create',
        delete: 'delete',
        like: 'like',
        comment: 'comment'
      },
      search: {
        query: 'query',
        results: 'results',
        suggestions: 'suggestions'
      },
      user: {
        online: 'user_online',
        offline: 'user_offline',
        statusUpdate: 'status_update'
      }
    }
  }
};

export function getWebSocketConfig(environment: 'development' | 'staging' | 'production' = 'development'): WebSocketConfig {
  return QUIET_SPACE_WEBSOCKET_CONFIG[environment];
}

export function createWebSocketConfig(overrides?: Partial<WebSocketConfig>): WebSocketConfig {
  const defaultConfig = getWebSocketConfig('development');
  return {
    ...defaultConfig,
    ...overrides
  } as WebSocketConfig;
}
