# Core Authentication Basic Module

Essential authentication interfaces and utilities for React integration.

## Overview

The `core-auth-basic` module provides the foundational authentication functionality needed by most applications. It includes core interfaces, validation utilities, essential type definitions, and configuration management.

## Installation

```bash
npm install @quiet-space/core-auth-basic
```

## Quick Start

```typescript
import { AuthModuleFactory } from '@quiet-space/core-auth-basic';

// Create authentication orchestrator
const auth = await AuthModuleFactory.createForEnvironment('production');

// Authenticate user
const result = await auth.authenticate('default', {
  email: 'user@example.com',
  password: 'password'
});
```

## Features

### Core Authentication
- **AuthModuleFactory** - Main factory for creating auth services
- **Basic Validation** - Essential validation utilities
- **Configuration Management** - Default configurations and validation
- **Type Safety** - Comprehensive TypeScript definitions
- **Error Handling** - Standardized error types and utilities

### Utilities Included
- `validateAuthConfig()` - Configuration validation
- `sanitizeAuthData()` - Data sanitization
- `formatAuthResult()` - Result formatting
- `isAuthResult()`, `isAuthError()` - Type guards
- `isTokenExpired()`, `isSessionExpired()` - Expiration checks
- `getTokenTimeToExpiry()`, `getSessionTimeToExpiry()` - TTL calculations

### Constants
- `AuthProviderType` enum - Available provider types
- `AuthStatus` enum - Authentication status types
- `AuthErrorType` enum - Error type definitions
- `DEFAULT_AUTH_CONFIG` - Sensible default configuration
- `AUTH_CONSTANTS` - Authentication constants
- `AuthLogLevel` enum - Logging levels

## Usage Examples

### Basic Authentication

```typescript
import { 
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData
} from '@quiet-space/core-auth-basic';

async function basicLogin(email: string, password: string) {
  // Validate input
  const sanitizedData = sanitizeAuthData({ email, password });
  
  // Create auth orchestrator
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    const result = await auth.authenticate('default', sanitizedData);
    
    if (result.success) {
      console.log('Login successful:', result.data.user);
      return result.data;
    } else {
      console.error('Login failed:', result.error);
      throw new Error(result.error.message);
    }
  } catch (error) {
    console.error('Authentication error:', error);
    throw error;
  }
}

// Usage
basicLogin('user@example.com', 'secure-password');
```

### Configuration Validation

```typescript
import { validateAuthConfig, DEFAULT_AUTH_CONFIG } from '@quiet-space/core-auth-basic';

function createCustomConfig() {
  const customConfig = {
    provider: 'jwt',
    tokenRefreshInterval: 600000, // 10 minutes
    maxLoginAttempts: 3
  };
  
  const validation = validateAuthConfig(customConfig);
  
  if (!validation.success) {
    console.error('Invalid configuration:', validation.errors);
    // Apply defaults for invalid values
    return DEFAULT_AUTH_CONFIG;
  }
  
  return { ...DEFAULT_AUTH_CONFIG, ...customConfig };
}

// Usage
const config = createCustomConfig();
```

### Error Handling

```typescript
import { 
  isAuthError,
  isTokenExpired,
  AuthErrorType
} from '@quiet-space/core-auth-basic';

function handleAuthError(error: unknown) {
  if (isAuthError(error)) {
    switch (error.type) {
      case AuthErrorType.TOKEN_EXPIRED:
        console.log('Token expired, please login again');
        break;
      case AuthErrorType.CREDENTIALS_INVALID:
        console.log('Invalid email or password');
        break;
      case AuthErrorType.RATE_LIMITED:
        console.log('Too many attempts, please try later');
        break;
      default:
        console.log('Authentication error:', error.message);
        break;
    }
  } else {
    console.log('Unexpected error:', error);
  }
}

function checkTokenValidity(token: any) {
  if (!token || isTokenExpired(token)) {
    console.log('Token is invalid or expired');
    return false;
  }
  
  return true;
}

// Usage
try {
  const result = await authenticate('user@example.com', 'password');
  handleAuthError(result.error);
} catch (error) {
  handleAuthError(error);
}
```

### Type Guards

```typescript
import { isAuthResult, isAuthToken, AuthSession } from '@quiet-space/core-auth-basic';

function processAuthResult(result: unknown) {
  if (isAuthResult(result)) {
    const session = result.data as AuthSession;
    
    if (session && isAuthToken(session.token)) {
      console.log('Valid authentication result');
      return session;
    }
  }
  
  console.warn('Invalid authentication result');
  return null;
}

// Usage
const session = processAuthResult(someResult);
if (session) {
  // User is authenticated
}
```

## Bundle Information

### Tree Shaking
This module supports tree shaking. Import only what you need:

```typescript
// Import only the factory
import { AuthModuleFactory } from '@quiet-space/core-auth-basic';

// Import only validation utilities
import { validateAuthConfig } from '@quiet-space/core-auth-basic';

// Import only type definitions
import type { AuthResult, AuthCredentials } from '@quiet-space/core-auth-basic';
```

### Bundle Size
- **Module Size**: 1,512 bytes
- **Gzipped**: ~800 bytes
- **Dependencies**: 0 (re-exports from core-authentication)
- **Tree Shaking**: Full support

## Migration

### From core-authentication
If you're currently importing from `@quiet-space/core-authentication`, you can switch to the basic module:

```typescript
// Before
import { AuthModuleFactory } from '@quiet-space/core-authentication';

// After
import { AuthModuleFactory } from '@quiet-space/core-auth-basic';
```

The API is identical, but the bundle size is significantly smaller.

## Support

For issues, questions, or contributions, please use the main authentication module repository.

---

**Version**: 1.0.0  
**Last Updated**: February 22, 2026
