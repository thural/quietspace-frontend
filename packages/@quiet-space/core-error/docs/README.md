# @quiet-space/core-error

Enterprise error handling system for QuietSpace applications.

## Overview

The Core Error package provides a centralized, enterprise-grade error handling system following the Black Box pattern. It offers comprehensive error classification, standardized error messages, and unified error management across all QuietSpace applications.

## Features

- **Error Classification**: Advanced pattern-based error classification system
- **Standardized Messages**: Consistent error messages with context interpolation
- **Error Factory**: Unified factory for creating all error types
- **Black Box Pattern**: Clean public APIs with hidden implementation
- **Type Safety**: Full TypeScript support with comprehensive interfaces
- **Enterprise Ready**: Production-grade error handling with recovery strategies

## Installation

```bash
yarn add @quiet-space/core-error
```

## Usage

```typescript
import { ErrorFactory, ErrorMessageGenerator } from '@quiet-space/core-error';

// Create standardized errors
const error = ErrorFactory.createNetworkError({
  message: 'Connection failed',
  statusCode: 500,
  context: { url: '/api/data' }
});

// Generate user-friendly messages
const userMessage = ErrorMessageGenerator.generateUserMessage(error);
```

## API

### ErrorFactory

Factory methods for creating all error types:

- `createNetworkError(config)` - Network-related errors
- `createValidationError(config)` - Validation errors
- `createAuthenticationError(config)` - Authentication errors
- `createSystemError(config)` - System-level errors

### ErrorMessageGenerator

Generate user-friendly error messages:

- `generateUserMessage(error)` - User-friendly message
- `generateTechnicalMessage(error)` - Technical details
- `getSuggestedAction(error)` - Recovery suggestions

### Error Types

Comprehensive error type system:

- `IError` - Base error interface
- `NetworkError` - Network-specific errors
- `ValidationError` - Validation errors
- `AuthenticationError` - Authentication errors
- `SystemError` - System-level errors

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: Type definitions and contracts
- **Factory Functions**: Clean creation patterns
- **Utilities**: Helper functions for error management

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
