# @quiet-space/core-authentication

Enterprise authentication system for QuietSpace applications.

## Overview

The Core Authentication package provides a comprehensive, enterprise-grade authentication system following Black Box pattern. It offers multi-factor authentication, OAuth integration, rate limiting, session management, token rotation, and seamless integration with error handling and caching systems.

## Features

- **Multi-Provider Support**: OAuth, SAML, LDAP, and custom providers
- **Multi-Factor Authentication**: TOTP, SMS, email, and backup codes
- **Security Features**: Rate limiting, session management, token rotation
- **Enterprise Integration**: SSO, SAML, and LDAP support
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-authentication
```

## Usage

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

// Create authentication orchestrator
const auth = await AuthModuleFactory.createForEnvironment('production');

// Authenticate user
const result = await auth.authenticate({
  username: 'user@example.com',
  password: 'password'
});

if (result.success) {
  const session = result.data;
  // Use session
}
```

## API

### AuthModuleFactory

Factory methods for creating authentication systems:

- `createForEnvironment(environment)` - Environment-specific auth
- `createWithConfig(config)` - Custom configuration
- `createTestAuth()` - Test authentication system

### IAuthOrchestrator

Main authentication interface:

- `authenticate(credentials)` - Authenticate user
- `validateSession(session)` - Validate session
- `refreshToken(token)` - Refresh access token
- `logout(session)` - Terminate session

### Authentication Providers

- `OAuthProvider` - OAuth 2.0/OIDC support
- `SAMLProvider` - SAML 2.0 integration
- `LDAPProvider` - LDAP directory integration
- `CustomProvider` - Custom authentication logic

### Multi-Factor Authentication

- `MFAOrchestrator` - MFA coordination
- `TOTPProvider` - Time-based OTP
- `SMSProvider` - SMS verification
- `EmailProvider` - Email verification

## Advanced Features

### Security
- Rate limiting with progressive delays
- Session timeout and rotation
- Token refresh and revocation
- Brute force protection

### Enterprise Features
- Single Sign-On (SSO)
- Security Assertion Markup Language (SAML)
- Lightweight Directory Access Protocol (LDAP)
- Active Directory integration

### Multi-Factor Authentication
- Time-based One-Time Password (TOTP)
- SMS and email verification
- Backup and recovery codes
- Hardware token support

### Monitoring and Health
- Authentication metrics and analytics
- Security event logging
- Health check endpoints
- Performance monitoring

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: IAuthProvider, IAuthOrchestrator, IMFAProvider
- **Factory Functions**: AuthModuleFactory for creating instances
- **Utilities**: Authentication helpers and security utilities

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
