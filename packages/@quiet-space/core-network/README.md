# @quiet-space/core-network

Enterprise network layer for QuietSpace applications.

## Overview

The Core Network package provides a comprehensive, enterprise-grade network layer following the Black Box pattern. It offers HTTP clients, retry strategies, input validation, and seamless integration with error handling and caching systems.

## Features

- **HTTP Client**: Axios-based API client with comprehensive configuration
- **Retry Strategies**: Multiple retry patterns (exponential backoff, linear, custom)
- **Input Validation**: Comprehensive request/response validation
- **Error Handling**: Integration with @quiet-space/core-error
- **Caching Integration**: Built-in cache support with @quiet-space/core-caching
- **Black Box Pattern**: Clean public APIs with hidden implementation
- **Type Safety**: Full TypeScript support throughout
- **Performance**: Optimized bundles with tree shaking

## Installation

```bash
yarn add @quiet-space/core-network
```

## Usage

```typescript
import { ApiClientFactory } from '@quiet-space/core-network';

// Create API client
const apiClient = ApiClientFactory.createApiClient({
  baseURL: 'https://api.example.com',
  timeout: 10000
});

// Create authenticated client
const authClient = ApiClientFactory.createAuthenticatedApiClient('your-token');

// Create client with retry
const retryClient = ApiClientFactory.createApiClientWithRetry({
  config: { timeout: 5000 },
  retryStrategy: 'exponential-backoff'
});

// Make requests
const response = await apiClient.get('/users');
const user = await apiClient.post('/users', userData);
```

## API

### IApiClient

Main interface for API client operations.

### ApiClientFactory

Factory class for creating API clients with different configurations.

### Retry Strategies

- `ExponentialBackoffStrategy`: Exponential backoff with jitter
- `LinearRetryStrategy`: Linear retry with fixed delays
- `NoRetryStrategy`: Fail fast without retries
- `CustomRetryStrategy`: Custom retry logic

### Validation

- `InputValidator`: Request/response validation
- `ValidationRules`: Built-in validation patterns

### Error Handling

- Integration with @quiet-space/core-error for consistent error management

## Advanced Features

### Error Handling
- Automatic error classification
- User-friendly error messages
- Recovery suggestions
- Integration with centralized error system

### Caching
- Built-in response caching
- Cache invalidation strategies
- Integration with core caching system

### Performance
- Request deduplication
- Connection pooling
- Timeout management
- Request cancellation

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: IApiClient, IRetryStrategy, IValidationRule
- **Factory Functions**: ApiClientFactory for creating instances
- **Utilities**: Network helpers and validation utilities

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
