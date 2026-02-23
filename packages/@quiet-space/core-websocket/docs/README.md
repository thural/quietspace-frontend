# @quiet-space/core-websocket

Enterprise WebSocket system for QuietSpace applications.

## Overview

The Core WebSocket package provides a comprehensive, enterprise-grade WebSocket system following the Black Box pattern. It offers real-time communication, connection management, security features, and seamless integration with caching and logging systems.

## Features

- **Real-time Communication**: Enterprise WebSocket service with SockJS/STOMP support
- **Connection Management**: Advanced connection pooling and health monitoring
- **Security**: Authentication, encryption, and message validation
- **Caching Integration**: Built-in cache invalidation and data synchronization
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-websocket
```

## Usage

```typescript
import { WebSocketFactory } from '@quiet-space/core-websocket';

// Create WebSocket service
const wsService = WebSocketFactory.createWebSocketService({
  url: 'ws://localhost:8080/ws',
  reconnectInterval: 5000,
  maxReconnectAttempts: 10
});

// Connect and subscribe
await wsService.connect();
const unsubscribe = wsService.subscribe('/topic/messages', (message) => {
  console.log('Received:', message);
});
```

## API

### WebSocketFactory

Factory methods for creating WebSocket services:

- `createWebSocketService(config)` - Standard WebSocket service
- `createSecureWebSocketService(config)` - Secure WebSocket with authentication
- `createWebSocketWithCache(config, cacheManager)` - WebSocket with caching

### IWebSocketService

Main WebSocket service interface:

- `connect()` - Establish connection
- `disconnect()` - Close connection
- `send(message)` - Send message
- `subscribe(topic, handler)` - Subscribe to topic
- `unsubscribe(topic)` - Unsubscribe from topic
- `getConnectionState()` - Get connection status

### Connection Management

- `ConnectionManager` - Connection pooling and lifecycle
- `ConnectionHealthMonitor` - Health checks and metrics
- `ConnectionPool` - Efficient connection reuse

### Security Features

- `WebSocketAuthenticator` - Authentication and authorization
- `WebSocketSecurity` - Message encryption and validation
- `SecurityManager` - Comprehensive security orchestration

## Advanced Features

### Connection Management
- Automatic reconnection with exponential backoff
- Connection pooling for performance
- Health monitoring and metrics
- Graceful degradation

### Security
- Token-based authentication
- Message encryption and signing
- Input validation and sanitization
- Rate limiting and abuse prevention

### Caching Integration
- Real-time cache invalidation
- Data synchronization strategies
- Offline support with cache
- Conflict resolution

### Performance
- Message batching and compression
- Connection multiplexing
- Memory-efficient buffering
- Performance monitoring

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: IWebSocketService, IConnectionManager, IWebSocketAuthenticator
- **Factory Functions**: WebSocketFactory for creating instances
- **Utilities**: WebSocket helpers and security utilities

Implementation details are hidden to maintain clean architecture.

## Development

```bash
# Install dependencies
yarn install

# Build the package
yarn build

# Run tests
yarn test

# Type checking
yarn type-check

# Linting
yarn lint
yarn lint:fix
```

## License

UNLICENSED - Private proprietary package.
