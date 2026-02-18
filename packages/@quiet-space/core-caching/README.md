# @quiet-space/core-caching

Enterprise caching system for QuietSpace applications.

## Overview

The Core Caching package provides a comprehensive, enterprise-grade caching system following the Black Box pattern. It offers advanced caching features including memory optimization, predictive caching, and comprehensive analytics.

## Features

- **Multiple Storage Backends**: Memory, localStorage, Redis support
- **Advanced Strategies**: LRU, LFU, TTL, and custom eviction strategies
- **Memory Management**: Object pooling, leak detection, and optimization
- **Predictive Caching**: ML-inspired predictive cache warming
- **Analytics Dashboard**: Comprehensive cache performance metrics
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-caching
```

## Usage

```typescript
import { CacheFactory } from '@quiet-space/core-caching';

// Create cache provider
const cache = CacheFactory.createMemoryCache({
  maxSize: 1000,
  ttl: 3600000, // 1 hour
  strategy: 'lru'
});

// Use cache
await cache.set('key', { data: 'value' });
const value = await cache.get('key');
await cache.delete('key');
```

## API

### CacheFactory

Factory methods for creating cache instances:

- `createMemoryCache(config)` - In-memory cache
- `createLocalStorageCache(config)` - Browser localStorage cache
- `createRedisCache(config)` - Redis cache (server-side)
- `createCacheWithStrategy(config, strategy)` - Custom strategy cache

### ICacheProvider

Main cache interface:

- `get(key)` - Retrieve cached value
- `set(key, value, ttl?)` - Store value with optional TTL
- `delete(key)` - Remove specific key
- `clear()` - Clear all cache entries
- `has(key)` - Check if key exists
- `getStats()` - Get cache statistics

### Advanced Features

#### Memory Management
- `MemoryPool` - Object pooling for performance
- `MemoryLeakDetector` - Detect and prevent memory leaks
- `CacheMemoryManager` - Comprehensive memory optimization

#### Predictive Caching
- `PredictiveCacheEngine` - ML-inspired cache warming
- `CacheWarmingManager` - Strategic cache preloading
- `CacheDependencyGraph` - Dependency-based invalidation

#### Analytics
- `CacheAnalyticsDashboard` - Performance monitoring
- `CacheStatistics` - Detailed usage metrics
- `PerformanceMetrics` - Response time analytics

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: ICacheProvider, ICacheStrategy, ICacheStorage
- **Factory Functions**: CacheFactory for creating instances
- **Utilities**: Cache helpers and configuration utilities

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
