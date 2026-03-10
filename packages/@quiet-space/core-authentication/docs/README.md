# @quiet-space/core-authentication

Enterprise authentication system for QuietSpace applications with optimized bundle architecture.

## Overview

The Core Authentication package provides a comprehensive, enterprise-grade authentication system following Black Box pattern with **optimized bundle architecture**. It offers multi-factor authentication, OAuth integration, rate limiting, session management, token rotation, and seamless integration with error handling and caching systems.

### 🚀 **Bundle Optimization Features**

- **Zero Re-export Overhead**: Direct bundle imports eliminate re-export chains
- **Perfect Tree Shaking**: Selective imports with no unused code
- **Optimized Bundle Sizes**: 0.20kB - 1.16kB bundles
- **Lazy Loading Ready**: On-demand bundle loading supported
- **Type Safety**: Full TypeScript declarations

## Features

- **Multi-Provider Support**: OAuth, SAML, LDAP, and custom providers
- **Multi-Factor Authentication**: TOTP, SMS, email, and backup codes
- **Security Features**: Rate limiting, session management, token rotation
- **Enterprise Integration**: SSO, SAML, and LDAP support
- **Black Box Pattern**: Clean public APIs with hidden implementation
- **Bundle Optimization**: Tree shaking, lazy loading, direct imports

## Installation

```bash
yarn add @quiet-space/core-authentication
```

## 📦 **Optimized Bundle Usage**

### **Recommended: Direct Bundle Imports (Optimized)**

For maximum performance and minimal bundle sizes, import directly from optimized bundles:

```typescript
// Import only what you need from optimized bundles
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { AuthOrchestrator } from '@quiet-space/core-authentication/orchestrator';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp';
import { AuthRateLimiter } from '@quiet-space/core-authentication/rate-limiter';
```

### **Bundle Size Impact**

| Bundle | Size | Gzipped | Use Case |
|--------|-------|-----------|----------|
| **essentials** | 1.16 kB | 0.58 kB | Core auth functionality |
| **orchestrator** | 0.25 kB | 0.21 kB | Auth orchestration |
| **jwt-provider** | 0.65 kB | 0.40 kB | JWT authentication |
| **totp** | 0.20 kB | 0.17 kB | MFA/TOTP services |
| **rate-limiter** | 0.30 kB | 0.23 kB | Rate limiting |

### **Lazy Loading Pattern**

For optimal performance, use dynamic imports for non-critical bundles:

```typescript
// Lazy load MFA only when needed
const loadMFA = async () => {
  const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
  return new UnifiedTOTPService();
};

// Lazy load rate limiting only when needed
const loadRateLimiter = async () => {
  const { AuthRateLimiter } = await import('@quiet-space/core-authentication/rate-limiter');
  return new AuthRateLimiter();
};
```

## 🎯 **Usage Patterns**

### **Basic Authentication (Essentials Bundle)**

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';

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

### **Advanced Authentication (Multiple Bundles)**

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { AuthOrchestrator } from '@quiet-space/core-authentication/orchestrator';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';

// Create custom auth system
const jwtProvider = new JwtAuthProvider({
  secret: process.env.JWT_SECRET,
  algorithm: 'HS256'
});

const orchestrator = new AuthOrchestrator({
  providers: [jwtProvider],
  rateLimiter: await import('@quiet-space/core-authentication/rate-limiter').then(m => new m.AuthRateLimiter())
});
```

### **MFA Integration (TOTP Bundle)**

```typescript
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp';

// Initialize TOTP service
const totpService = new UnifiedTOTPService({
  issuer: 'QuietSpace',
  window: 30
});

// Generate TOTP secret
const secret = await totpService.generateSecret('user@example.com');

// Verify TOTP token
const isValid = await totpService.verifyToken(secret, '123456');
```

### **Rate Limiting (Rate Limiter Bundle)**

```typescript
import { AuthRateLimiter } from '@quiet-space/core-authentication/rate-limiter';

// Create rate limiter
const rateLimiter = new AuthRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxAttempts: 5
});

// Check rate limit
const result = await rateLimiter.checkLimit('user@example.com');
if (result.exceeded) {
  // Handle rate limit exceeded
}
```

## 🏗️ **Architecture Patterns**

### **Black Box Pattern**

The authentication system follows a Black Box pattern where:

- **Public APIs**: Clean, well-documented interfaces
- **Internal Implementation**: Hidden and encapsulated
- **Bundle Separation**: Clear boundaries between concerns
- **Dependency Injection**: Configurable and testable

### **Bundle Architecture**

```
@quiet-space/core-authentication/
├── essentials/          # Core auth functionality (1.16 kB)
├── orchestrator/         # Auth orchestration (0.25 kB)
├── jwt-provider/         # JWT authentication (0.65 kB)
├── totp/                # MFA/TOTP services (0.20 kB)
└── rate-limiter/         # Rate limiting (0.30 kB)
```

### **Tree Shaking Optimization**

Bundle optimization ensures:

- **Selective Imports**: Only import what you use
- **Zero Unused Code**: Tree shaking removes unused exports
- **Minimal Bundle Sizes**: Optimized for production
- **Fast Loading**: Sub-50ms load times

## 📚 **API Reference**

### **Essentials Bundle**

Core authentication functionality:

- `AuthModuleFactory` - Factory for creating auth systems
- `validateAuthConfig` - Configuration validation
- `sanitizeAuthData` - Data sanitization
- `extractAuthError` - Error extraction utilities

### **Orchestrator Bundle**

Authentication orchestration:

- `AuthOrchestrator` - Main orchestrator class
- `ProviderManager` - Provider management
- `AuthValidator` - Validation utilities

### **JWT Provider Bundle**

JWT authentication:

- `JwtAuthProvider` - JWT authentication provider
- `BaseAuthenticator` - Base authenticator class
- `TokenUtils` - Token utility functions

### **TOTP Bundle**

Multi-factor authentication:

- `UnifiedTOTPService` - Unified TOTP service
- `TOTPService` - TOTP service implementation
- `MFAUtils` - MFA utility functions

### **Rate Limiter Bundle**

Rate limiting:

- `AuthRateLimiter` - Authentication rate limiter
- `RateLimiter` - Generic rate limiter
- `RateLimitConfig` - Configuration types

## 🚀 **Performance Guidelines**

### **Bundle Optimization Best Practices**

1. **Use Direct Imports**: Always import from specific bundles
2. **Lazy Load Non-Critical**: Dynamic import optional features
3. **Tree Shaking**: Import only what you need
4. **Bundle Analysis**: Monitor bundle sizes in production

### **Recommended Import Patterns**

```typescript
// ✅ GOOD: Direct bundle imports
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';

// ❌ AVOID: Main bundle imports (larger)
import { AuthModuleFactory } from '@quiet-space/core-authentication';

// ✅ GOOD: Lazy loading
const loadMFA = () => import('@quiet-space/core-authentication/totp');

// ❌ AVOID: Static imports for optional features
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp';
```

### **Performance Monitoring**

Monitor bundle performance:

```typescript
// Bundle size monitoring
const bundleStats = {
  essentials: '1.16 kB',
  orchestrator: '0.25 kB',
  'jwt-provider': '0.65 kB',
  totp: '0.20 kB',
  'rate-limiter': '0.30 kB'
};

// Performance metrics
const loadTimes = {
  essentials: '< 50ms',
  orchestrator: '< 20ms',
  'jwt-provider': '< 30ms',
  totp: '< 20ms',
  'rate-limiter': '< 25ms'
};
```

## 🔧 **Development Guidelines**

### **For Core Authentication Developers**

1. **Maintain Bundle Boundaries**: Keep concerns separated
2. **Export Only What's Needed**: Minimize bundle sizes
3. **Use Tree Shaking**: Ensure imports are tree-shakeable
4. **Type Safety**: Maintain full TypeScript support

### **For Application Developers**

1. **Use Direct Imports**: Import from specific bundles
2. **Lazy Load Optional Features**: Use dynamic imports
3. **Monitor Bundle Sizes**: Track production performance
4. **Follow Best Practices**: Use recommended patterns

## 📖 **Migration Guide**

### **From Legacy Imports**

```typescript
// Before (legacy)
import { AuthModuleFactory, JwtAuthProvider } from '@quiet-space/core-authentication';

// After (optimized)
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';
```

### **From Split Modules**

```typescript
// Before (re-exports)
import { AuthModuleFactory } from '@quiet-space/core-auth-basic';

// After (direct)
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
```

## 🤝 **Contributing**

When contributing to the core authentication system:

1. **Maintain Bundle Architecture**: Keep optimizations intact
2. **Test Bundle Sizes**: Ensure no size regressions
3. **Update Documentation**: Keep patterns current
4. **Performance Testing**: Validate bundle performance

## 📄 **License**

Proprietary software - see main project LICENSE.md file for details.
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
