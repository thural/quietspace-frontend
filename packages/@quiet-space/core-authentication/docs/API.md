# Authentication Module API Documentation

## Overview

The `@quiet-space/core-authentication` module provides enterprise-grade authentication with SOLID principles, Black Box pattern, and comprehensive security features.

## Quick Start

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

// Create authentication orchestrator
const auth = await AuthModuleFactory.createForEnvironment('production');

// Authenticate user
const result = await auth.authenticate('default', {
  email: 'user@example.com',
  password: 'password'
});

if (result.success) {
  const session = result.data;
  // Use session
}
```

## Core API

### AuthModuleFactory

Main factory for creating authentication services.

#### Methods

##### `createForEnvironment(environment?: string)`
Creates authentication orchestrator for specified environment.

**Parameters:**
- `environment` - Optional environment name ('development', 'production', etc.)

**Returns:** `Promise<AuthOrchestrator>`

**Example:**
```typescript
const auth = await AuthModuleFactory.createForEnvironment('production');
```

##### `createWithConfig(config: Partial<IAuthConfig>)`
Creates authentication orchestrator with custom configuration.

**Parameters:**
- `config` - Partial configuration object

**Returns:** `AuthOrchestrator`

**Example:**
```typescript
const auth = await AuthModuleFactory.createWithConfig({
  provider: AuthProviderType.JWT,
  tokenRefreshInterval: 300000
});
```

### AuthOrchestrator

Main authentication service implementing `IAuthService` interface.

#### Methods

##### `authenticate(providerName: string, credentials: AuthCredentials)`
Authenticates user with specified provider.

**Parameters:**
- `providerName` - Provider identifier ('default', 'oauth', 'saml', etc.)
- `credentials` - Authentication credentials

**Returns:** `Promise<AuthResult<AuthSession>>`

**Example:**
```typescript
const result = await auth.authenticate('default', {
  email: 'user@example.com',
  password: 'password'
});
```

##### `getCurrentSession()`
Gets current authentication session.

**Returns:** `Promise<AuthSession | null>`

**Example:**
```typescript
const session = await auth.getCurrentSession();
if (session) {
  console.log('User is authenticated');
}
```

##### `globalSignout()`
Signs out from all providers with comprehensive cleanup.

**Returns:** `Promise<void>`

**Example:**
```typescript
await auth.globalSignout();
```

##### `getCapabilities()`
Gets list of service capabilities.

**Returns:** `string[]`

**Example:**
```typescript
const capabilities = auth.getCapabilities();
console.log('Available capabilities:', capabilities);
```

### Workflow Utilities

High-level workflow functions for common authentication operations.

#### `createCompleteAuthService(authenticator, tokenManager, userManager, providerManager)`
Creates a complete authentication service setup.

**Parameters:**
- `authenticator` - Authentication provider
- `tokenManager` - Token management service  
- `userManager` - User management service
- `providerManager` - Provider management service

**Returns:** Complete service object with all capabilities

**Example:**
```typescript
const authService = createCompleteAuthService(
  authenticator,
  tokenManager,
  userManager,
  providerManager
);
```

#### `performAuthWithToken(authenticator, tokenManager, credentials)`
Performs token-based authentication.

**Example:**
```typescript
const result = await performAuthWithToken(authenticator, tokenManager, credentials);
```

#### `performValidateAndRefresh(authenticator, tokenManager)`
Validates and refreshes current token.

**Example:**
```typescript
const result = await performValidateAndRefresh(authenticator, tokenManager);
```

### Utility Functions

#### `validateAuthConfig(config)`
Validates authentication configuration.

**Parameters:**
- `config` - Configuration object to validate

**Returns:** Validation result

**Example:**
```typescript
const validation = validateAuthConfig(config);
if (!validation.success) {
  console.error('Invalid config:', validation.error);
}
```

#### `sanitizeAuthData(data)`
Sanitizes authentication data for security.

**Parameters:**
- `data` - Data to sanitize

**Returns:** Sanitized data

**Example:**
```typescript
const cleanData = sanitizeAuthData(userData);
```

#### `formatAuthResult(success, data?, error?)`
Formats authentication result consistently.

**Parameters:**
- `success` - Success status
- `data` - Optional result data
- `error` - Optional error information

**Returns:** Formatted AuthResult

**Example:**
```typescript
const result = formatAuthResult(true, { user, session });
```

#### Type Guards

##### `isAuthResult(obj)`
Checks if object is valid AuthResult.

##### `isAuthError(obj)`
Checks if object is valid authentication error.

##### `isAuthToken(obj)`
Checks if object is valid authentication token.

##### `isAuthSession(obj)`
Checks if object is valid authentication session.

##### `isTokenExpired(token)`
Checks if token is expired.

**Example:**
```typescript
if (isTokenExpired(token)) {
  console.log('Token expired, refresh needed');
}
```

### Constants and Enums

#### AuthProviderType
Enumeration of available authentication providers.

```typescript
enum AuthProviderType {
  JWT = 'jwt',
  OAUTH = 'oauth', 
  SAML = 'saml',
  LDAP = 'ldap',
  API_KEY = 'api_key',
  SESSION = 'session'
}
```

#### AuthStatus
Enumeration of authentication statuses.

```typescript
enum AuthStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  SUCCESS = 'success',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}
```

#### AuthErrorType
Enumeration of error types.

```typescript
enum AuthErrorType {
  VALIDATION_ERROR = 'validation_error',
  NETWORK_ERROR = 'network_error',
  SERVER_ERROR = 'server_error',
  TOKEN_EXPIRED = 'token_expired',
  TOKEN_INVALID = 'token_invalid',
  CREDENTIALS_INVALID = 'credentials_invalid',
  ACCOUNT_LOCKED = 'account_locked',
  RATE_LIMITED = 'rate_limited',
  PROVIDER_NOT_FOUND = 'provider_not_found',
  UNKNOWN_ERROR = 'unknown_error'
}
```

#### DEFAULT_AUTH_CONFIG
Default configuration object with sensible defaults.

**Key Properties:**
- `provider`: AuthProviderType.JWT
- `tokenRefreshInterval`: 300000 (5 minutes)
- `sessionTimeout`: 3600000 (1 hour)
- `maxLoginAttempts`: 5
- `lockoutDuration`: 900000 (15 minutes)
- `enableTwoFactorAuth`: false
- `passwordMinLength`: 8
- `enableRateLimiting`: true

### MFA Services

#### UnifiedMFAOrchestrator
Main MFA orchestration service.

##### Methods

###### `getAvailableMethods(userId)`
Gets available MFA methods for user.

**Returns:** `Promise<MFAMethodType[]>`

**Example:**
```typescript
const methods = await mfaOrchestrator.getAvailableMethods('user-123');
console.log('Available MFA methods:', methods);
```

###### `enrollMethod(userId, methodType, enrollmentData)`
Enrolls user in MFA method.

**Parameters:**
- `userId` - User identifier
- `methodType` - MFA method type
- `enrollmentData` - Enrollment-specific data

**Returns:** `Promise<MFAEnrollmentResult>`

**Example:**
```typescript
const result = await mfaOrchestrator.enrollMethod(
  'user-123',
  MFAMethodType.TOTP,
  { secret: 'user-secret' }
);
```

###### `verifyChallenge(userId, methodType, verificationData)`
Verifies MFA challenge.

**Parameters:**
- `userId` - User identifier
- `methodType` - MFA method type  
- `verificationData` - Verification data

**Returns:** `Promise<MFAVerificationResult>`

**Example:**
```typescript
const result = await mfaOrchestrator.verifyChallenge(
  'user-123',
  MFAMethodType.TOTP,
  { code: '123456' }
);
```

#### MFA Factory Functions

##### `createDefaultMFAOrchestrator()`
Creates MFA orchestrator with default configuration.

**Returns:** `UnifiedMFAOrchestrator`

##### `createCustomMFAOrchestrator(config)`
Creates MFA orchestrator with custom configuration.

**Parameters:**
- `config` - MFA configuration object

**Returns:** `UnifiedMFAOrchestrator`

##### `createTestMFAOrchestrator()`
Creates MFA orchestrator for testing.

**Returns:** `UnifiedMFAOrchestrator`

### Security Services

#### AuthRateLimiter
Rate limiting service for authentication attempts.

##### Methods

###### `isAllowed(userId, action)`
Checks if action is allowed for user.

**Returns:** `Promise<boolean>`

###### `recordAttempt(userId, action, success)`
Records authentication attempt.

###### `getRemainingAttempts(userId)`
Gets remaining attempts for user.

#### DefaultRateLimitConfigs
Predefined rate limiting configurations.

**Configs:**
- `LOGIN_ATTEMPTS` - Login attempt limits
- `PASSWORD_RESET` - Password reset limits  
- `MFA_ATTEMPTS` - MFA attempt limits

### Provider Management

#### ProviderManager
Manages multiple authentication providers.

##### Methods

###### `registerProvider(provider)`
Registers new authentication provider.

###### `getProvider(name)`
Gets registered provider by name.

###### `removeProvider(name)`
Removes registered provider.

###### `listProviders()`
Lists all registered providers.

### Plugin System

#### Plugin Functions

##### `createAuthPlugin(name, version, implementation)`
Creates new authentication plugin.

**Parameters:**
- `name` - Plugin name
- `version` - Plugin version
- `implementation` - Plugin implementation

**Returns:** `IAuthPlugin`

##### `registerAuthPlugin(plugin)`
Registers plugin with authentication system.

##### `getAuthPlugin(name)`
Gets registered plugin by name.

### Error Handling

#### Error Types

##### AuthenticationError
Custom error class for authentication errors.

**Properties:**
- `type` - Error type from AuthErrorType
- `message` - Error message
- `code` - Error code
- `details` - Additional error details

**Example:**
```typescript
throw new AuthenticationError(
  AuthErrorType.VALIDATION_ERROR,
  'Invalid credentials',
  'CREDENTIALS_INVALID',
  { field: 'email', reason: 'invalid_format' }
);
```

#### Error Utilities

##### `extractAuthError(error)`
Extracts authentication error from generic error.

##### `createAuthenticationError(message, type?, code?)`
Creates standardized authentication error.

### Configuration

#### Environment Configuration
Supports environment-based configuration loading.

##### `createEnvironmentAuthConfig()`
Creates configuration from environment variables.

##### `loadAuthConfiguration(options)`
Loads configuration from files and environment.

### Type Definitions

#### Core Interfaces

##### `IAuthService`
Main authentication service interface.

##### `IAuthRepository`
Authentication data repository interface.

##### `IAuthValidator`  
Authentication validation interface.

##### `IAuthLogger`
Authentication logging interface.

##### `IAuthMetrics`
Authentication metrics interface.

##### `IAuthConfig`
Authentication configuration interface.

#### Domain Types

##### `AuthResult<T>`
Generic authentication result type.

##### `AuthUser`
User information type.

##### `AuthCredentials`
Authentication credentials type.

##### `AuthToken`
Authentication token type.

##### `AuthSession`
Authentication session type.

##### `AuthEvent`
Authentication event type.

## Usage Patterns

### Basic Authentication
```typescript
import { AuthModuleFactory, AuthProviderType } from '@quiet-space/core-authentication';

const auth = await AuthModuleFactory.createForEnvironment();
const result = await auth.authenticate('default', {
  email: 'user@example.com',
  password: 'password'
});

if (result.success) {
  const session = result.data;
  // User is authenticated
}
```

### MFA Integration
```typescript
import { createDefaultMFAOrchestrator, MFAMethodType } from '@quiet-space/core-authentication';

const mfa = createDefaultMFAOrchestrator();

// Enroll TOTP
const enrollment = await mfa.enrollMethod('user-123', MFAMethodType.TOTP, {
  secret: 'generated-secret'
});

// Verify challenge
const verification = await mfa.verifyChallenge('user-123', MFAMethodType.TOTP, {
  code: '123456'
});
```

### Provider Management
```typescript
import { ProviderManager, OAuthAuthProvider } from '@quiet-space/core-authentication';

const providerManager = new ProviderManager(logger);

// Register OAuth provider
const oauthProvider = new OAuthAuthProvider({
  clientId: 'your-client-id',
  clientSecret: 'your-client-secret',
  authorizationUrl: 'https://oauth.example.com/authorize'
});

providerManager.registerProvider('oauth', oauthProvider);
```

### Error Handling
```typescript
import { AuthErrorType, createAuthenticationError } from '@quiet-space/core-authentication';

try {
  await auth.authenticate(credentials);
} catch (error) {
  if (error.type === AuthErrorType.TOKEN_EXPIRED) {
    // Handle token expiration
    await refreshToken();
  } else {
    // Handle other errors
    console.error('Authentication failed:', error.message);
  }
}
```

## Migration Guide

### From v1.x to v2.x

#### Breaking Changes
- SOLID principles enforcement
- Interface segregation implementation
- Enhanced error handling
- Improved MFA orchestration

#### Migration Steps
1. Update factory method calls
2. Implement proper error handling
3. Use new MFA orchestration
4. Update configuration handling

## Troubleshooting

### Common Issues

#### "Provider not found" Error
**Cause:** Requested provider not registered.

**Solution:** Register provider before use or check provider name.

#### Token Expiration
**Cause:** Token has expired.

**Solution:** Implement token refresh logic or re-authenticate.

#### MFA Enrollment Issues
**Cause:** Invalid enrollment data or unsupported method.

**Solution:** Validate enrollment data and check method availability.

### Performance Considerations

#### Bundle Size
- Use split imports for tree shaking
- Import only needed functionality
- Consider lazy loading for optional features

#### Memory Usage
- Dispose of properly unused services
- Clear sensitive data after logout
- Use efficient data structures

#### Security
- Always validate inputs
- Use HTTPS for all communications
- Implement proper rate limiting
- Store secrets securely

## Best Practices

### Configuration
- Use environment variables for sensitive data
- Validate all configuration
- Use sensible defaults
- Document custom configurations

### Error Handling
- Handle all error types gracefully
- Provide meaningful error messages
- Log errors appropriately
- Never expose sensitive information in errors

### Security
- Implement proper rate limiting
- Use secure token storage
- Validate all inputs
- Follow OWASP guidelines

### Performance
- Use lazy loading for optional features
- Implement proper caching
- Monitor authentication metrics
- Optimize bundle sizes

---

For more detailed examples and advanced usage patterns, see the [Examples](./EXAMPLES.md) documentation.
