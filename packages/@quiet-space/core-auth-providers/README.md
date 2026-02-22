# Core Authentication Providers Module

Enterprise authentication providers (OAuth, SAML, LDAP, JWT, Session) for React integration.

## Overview

The `core-auth-providers` module provides enterprise-grade authentication provider management with support for OAuth, SAML, LDAP, JWT, and session-based authentication. It includes provider registration, dynamic loading, and utility functions.

## Installation

```bash
npm install @quiet-space/core-auth-providers
```

## Quick Start

```typescript
import { 
  ProviderManager,
  performManageProviders
} from '@quiet-space/core-auth-providers';

// Create provider manager
const providerManager = new ProviderManager(logger);

// Use provider management utilities
const result = await performManageProviders([
  {
    operation: 'register',
    providerName: 'oauth',
    config: { /* OAuth config */ }
  },
  {
    operation: 'list',
    includeInactive: false
  }
]);
```

## Features

### Provider Management
- **ProviderManager** - Main provider orchestration service
- **Dynamic Registration** - Runtime provider registration
- **Provider Discovery** - Automatic provider detection
- **Configuration Management** - Provider-specific configuration
- **Health Monitoring** - Provider status and health checks

### Enterprise Providers
- **OAuth Provider** - OAuth 2.0 authentication
- **SAML Provider** - SAML 2.0 SSO integration
- **LDAP Provider** - LDAP directory authentication
- **JWT Provider** - JSON Web Token validation
- **Session Provider** - Session-based authentication

### Utility Functions
- `performManageProviders()` - Batch provider operations
- Provider registration and removal
- Configuration management
- Health status monitoring

### Type Safety
- Comprehensive provider interfaces
- Type-safe configuration objects
- Proper error handling for providers
- Plugin architecture support

## Usage Examples

### Provider Registration

```typescript
import { 
  ProviderManager,
  OAuthAuthProvider,
  SAMLAuthProvider,
  LDAPAuthProvider
} from '@quiet-space/core-auth-providers';

async function setupProviders() {
  const providerManager = new ProviderManager(logger);
  
  // Register OAuth provider
  const oauthProvider = new OAuthAuthProvider({
    clientId: process.env.OAUTH_CLIENT_ID,
    clientSecret: process.env.OAUTH_CLIENT_SECRET,
    authorizationUrl: 'https://github.com/login/oauth/authorize',
    tokenUrl: 'https://github.com/login/oauth/access_token',
    scopes: ['user:email', 'read:org']
  });
  
  providerManager.registerProvider('github', oauthProvider);
  console.log('OAuth provider registered');
  
  // Register SAML provider
  const samlProvider = new SAMLAuthProvider({
    entryPoint: 'https://sso.company.com/saml',
    issuer: 'https://sso.company.com/saml/metadata',
    certificatePath: '/path/to/cert.pem'
  });
  
  providerManager.registerProvider('saml', samlProvider);
  console.log('SAML provider registered');
  
  // Register LDAP provider
  const ldapProvider = new LDAPAuthProvider({
    url: 'ldap://ldap.company.com',
    baseDN: 'dc=company,dc=com',
    bindDN: 'cn=admin,dc=company,dc=com'
  });
  
  providerManager.registerProvider('ldap', ldapProvider);
  console.log('LDAP provider registered');
  
  return providerManager;
}

// Usage
const providerManager = await setupProviders();
```

### Multi-Provider Authentication

```typescript
import { 
  ProviderManager,
  AuthProviderType
} from '@quiet-space/core-auth-providers';

async function multiProviderAuth(userId: string, credentials: any) {
  const providerManager = new ProviderManager(logger);
  
  try {
    // Try OAuth first
    let result = await providerManager.getProvider('oauth')?.authenticate(credentials);
    
    // Fallback to LDAP if OAuth fails
    if (!result?.success) {
      result = await providerManager.getProvider('ldap')?.authenticate(credentials);
    }
    
    // Fallback to JWT if others fail
    if (!result?.success) {
      result = await providerManager.getProvider('jwt')?.authenticate(credentials);
    }
    
    if (result?.success) {
      console.log('Authentication successful with provider:', result.data?.provider);
      return result;
    } else {
      console.error('All providers failed');
      throw new Error('Authentication failed with all providers');
    }
  } catch (error) {
    console.error('Multi-provider authentication error:', error);
    throw error;
  }
}

// Usage
const result = await multiProviderAuth('user-123', {
  email: 'user@example.com',
  password: 'password'
});
```

### Provider Configuration

```typescript
import { 
  ProviderManager,
  AuthProviderType
} from '@quiet-space/core-auth-providers';

function configureProvider(providerType: AuthProviderType, config: any) {
  const providerManager = new ProviderManager(logger);
  
  // Get provider by type
  const provider = providerManager.getProvider(providerType);
  
  if (provider) {
    // Update provider configuration
    provider.updateConfig(config);
    console.log(`${providerType} provider configured`);
  } else {
    console.error(`Provider ${providerType} not found`);
  }
  
  return providerManager;
}

// Usage
const oauthManager = configureProvider(AuthProviderType.OAUTH, {
  clientId: 'new-client-id',
  scopes: ['profile', 'email']
});
```

### Provider Health Monitoring

```typescript
import { 
  ProviderManager,
  performManageProviders
} from '@quiet-space/core-auth-providers';

async function checkProviderHealth() {
  const providerManager = new ProviderManager(logger);
  
  try {
    // Check health of all providers
    const result = await performManageProviders([
      {
        operation: 'health-check',
        includeInactive: false
      }
    ]);
    
    if (result.success) {
      console.log('Provider health check completed');
      result.data?.forEach(provider => {
        console.log(`Provider ${provider.name}: ${provider.status}`);
      });
    } else {
      console.error('Provider health check failed:', result.error);
    }
  } catch (error) {
    console.error('Provider health check error:', error);
  }
}

// Usage
checkProviderHealth();
```

### Custom Provider Implementation

```typescript
import { 
  ProviderManager,
  IAuthenticator
} from '@quiet-space/core-auth-providers';

// Custom database provider
class DatabaseAuthProvider implements IAuthenticator {
  readonly name = 'database';
  
  async authenticate(credentials: any) {
    try {
      // Implement database authentication
      const user = await this.findUserInDatabase(credentials.email);
      
      if (user && await this.verifyPassword(user.password, credentials.password)) {
        return {
          success: true,
          data: {
            user: {
              id: user.id,
              email: user.email,
              name: user.name
            },
            token: this.generateToken(user),
            expiresAt: new Date(Date.now() + 3600000)
          }
        };
      } else {
        return {
          success: false,
          error: {
            type: 'credentials_invalid',
            message: 'Invalid email or password'
          }
        };
      }
    } catch (error) {
      return {
        success: false,
        error: {
          type: 'network_error',
          message: 'Database connection failed'
        }
      };
    }
  }
  
  private async findUserInDatabase(email: string) {
    // Database lookup implementation
    console.log('Looking up user:', email);
    return { id: '123', email, name: 'John Doe' };
  }
  
  private async verifyPassword(storedPassword: string, providedPassword: string) {
    return storedPassword === providedPassword;
  }
  
  private generateToken(user: any) {
    // JWT token generation
    return Buffer.from(`${user.id}:${Date.now()}`).toString('base64');
  }
}

async function setupCustomProvider() {
  const providerManager = new ProviderManager(logger);
  
  // Register custom provider
  const customProvider = new DatabaseAuthProvider();
  providerManager.registerProvider('database', customProvider);
  
  console.log('Custom database provider registered');
  return providerManager;
}

// Usage
const providerManager = await setupCustomProvider();
```

## Bundle Information

### Tree Shaking
Import only the providers you need:

```typescript
// Import only provider manager
import { ProviderManager } from '@quiet-space/core-auth-providers';

// Import only OAuth provider
import { OAuthAuthProvider } from '@quiet-space/core-auth-providers';
```

### Bundle Size
- **Module Size**: 963 bytes
- **Gzipped**: ~500 bytes
- **Dependencies**: 0 (re-exports from core-authentication)
- **Tree Shaking**: Full support

## Security Considerations

- Validate all provider configurations
- Use secure communication channels
- Implement proper certificate validation for SAML
- Use connection pooling for LDAP providers
- Store provider secrets securely
- Implement rate limiting for provider attempts

## Best Practices

- Use environment variables for sensitive configuration
- Implement proper error handling for provider failures
- Monitor provider performance and health
- Use connection pooling for external providers
- Implement graceful fallback mechanisms

---

**Version**: 1.0.0  
**Last Updated**: February 22, 2026
