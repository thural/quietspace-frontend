# @quiet-space/core-logging

Enterprise logging system for QuietSpace applications.

## Overview

The Core Logging package provides a centralized, enterprise-grade logging system following the Black Box pattern. It offers comprehensive logging capabilities with structured logging, multiple log levels, and seamless integration with the core error system.

## Features

- **Structured Logging**: JSON-based structured logging with context
- **Multiple Log Levels**: Debug, Info, Warn, Error, Critical levels
- **Log Formatting**: Flexible formatting options for different environments
- **Error Integration**: Seamless integration with @quiet-space/core-error
- **Performance Optimized**: Efficient logging with minimal overhead
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-logging
```

## Usage

```typescript
import { LoggerFactory } from '@quiet-space/core-logging';

// Create logger
const logger = LoggerFactory.createLogger('MyComponent');

// Log messages
logger.info('Application started');
logger.error('Error occurred', { error: someError });
logger.debug('Debug information', { data: someData });
```

## API

### LoggerFactory

Factory methods for creating loggers:

- `createLogger(name)` - Create named logger
- `createLoggerWithConfig(name, config)` - Create logger with custom config
- `getDefaultLogger()` - Get default logger instance

### ILogger

Logger interface with methods:

- `debug(message, context?)` - Debug level logging
- `info(message, context?)` - Info level logging
- `warn(message, context?)` - Warning level logging
- `error(message, context?)` - Error level logging
- `critical(message, context?)` - Critical level logging

### LogConfig

Configuration options:

- `level` - Minimum log level
- `format` - Log format (json, text)
- `outputs` - Output destinations (console, file)
- `context` - Default context for all log entries

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: ILogger, ILogConfig, ILogEntry
- **Factory Functions**: LoggerFactory for creating loggers
- **Utilities**: Log formatting and configuration helpers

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
