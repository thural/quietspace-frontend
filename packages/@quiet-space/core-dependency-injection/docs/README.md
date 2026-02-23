# @quiet-space/core-dependency-injection

Enterprise dependency injection system for QuietSpace applications.

## Overview

The Core Dependency Injection package provides a comprehensive, enterprise-grade IoC container system following the Black Box pattern. It offers manual registration, factory functions, health monitoring, and cycle detection for robust dependency management.

## Features

- **IoC Container**: Full-featured dependency injection container
- **Service Registry**: Centralized service registration and discovery
- **Factory Functions**: Flexible service creation patterns
- **Health Monitoring**: Container health checks and cycle detection
- **Performance Metrics**: Dependency resolution performance tracking
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-dependency-injection
```

## Usage

```typescript
import { Container, ServiceFactory } from '@quiet-space/core-dependency-injection';

// Create container
const container = new Container();

// Register services
container.registerSingleton('ILogger', () => new ConsoleLogger());
container.registerTransient('IDataService', () => new DataService());

// Resolve services
const logger = container.get<ILogger>('ILogger');
const dataService = container.get<IDataService>('IDataService');
```

## API

### Container

Main IoC container interface:

- `register<T>(token, factory)` - Register service factory
- `registerSingleton<T>(token, implementation)` - Register singleton
- `registerTransient<T>(token, implementation)` - Register transient
- `get<T>(token)` - Resolve service instance
- `has(token)` - Check if service is registered
- `clear()` - Clear all registrations

### ServiceFactory

Factory utilities for service creation:

- `createService(config)` - Create service with configuration
- `createServiceWithDeps(config, dependencies)` - Create with dependencies
- `createMockService(token)` - Create mock for testing

### Health Monitoring

- `performHealthCheck(container)` - Comprehensive health check
- `getDependencyGraph(container)` - Visualize dependency graph
- `detectCircularDependencies(container)` - Cycle detection

## Advanced Features

### Lifecycle Management
- Service creation and destruction hooks
- Dependency injection with constructor injection
- Property and method injection support

### Performance Optimization
- Lazy loading of services
- Circular dependency detection
- Memory leak prevention

### Testing Support
- Mock service creation
- Test container isolation
- Dependency mocking utilities

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: IContainer, IServiceRegistry, IFactory
- **Factory Functions**: ServiceFactory for creating instances
- **Utilities**: Health monitoring and diagnostic utilities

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
