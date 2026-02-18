# @quiet-space/core-data-service

Enterprise data service layer for QuietSpace applications.

## Overview

The Core Data Service package provides a comprehensive, enterprise-grade data layer following the Black Box pattern. It offers repository patterns, performance monitoring, caching integration, and seamless integration with network and WebSocket systems.

## Features

- **Repository Pattern**: Clean data access abstraction
- **Performance Monitoring**: Comprehensive metrics and analytics
- **Caching Integration**: Built-in cache support and invalidation
- **Real-time Updates**: WebSocket integration for live data
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-data-service
```

## Usage

```typescript
import { DataServiceFactory } from '@quiet-space/core-data-service';

// Create data service
const dataService = DataServiceFactory.createDataService({
  baseURL: 'https://api.example.com',
  cacheEnabled: true,
  realTimeEnabled: true
});

// Use repository pattern
const userRepository = dataService.getRepository('User');
const users = await userRepository.findAll();
const user = await userRepository.findById('123');
```

## API

### DataServiceFactory

Factory methods for creating data services:

- `createDataService(config)` - Standard data service
- `createCachedDataService(config, cacheManager)` - With caching
- `createRealtimeDataService(config, wsManager)` - With real-time updates

### IDataRepository

Repository interface:

- `findById<T>(id)` - Find entity by ID
- `findAll<T>()` - Find all entities
- `create<T>(data)` - Create new entity
- `update<T>(id, data)` - Update entity
- `delete<T>(id)` - Delete entity

### Performance Monitoring

- `PerformanceMetrics` - Performance data collection
- `PerformanceMonitoringService` - Real-time monitoring
- `withPerformanceTiming` - Performance wrapper

## Advanced Features

### Repository Pattern
- Generic repository interface
- Custom repository implementations
- Query building and execution
- Transaction support

### Performance Monitoring
- Query performance metrics
- Cache hit/miss ratios
- Network request timing
- Memory usage tracking

### Caching Integration
- Automatic cache invalidation
- Query result caching
- Cache warming strategies
- Performance optimization

### Real-time Updates
- WebSocket integration
- Live data synchronization
- Event-driven updates
- Conflict resolution

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: IDataRepository, IDataService, IPerformanceMonitor
- **Factory Functions**: DataServiceFactory for creating instances
- **Utilities**: Data helpers and performance utilities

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
