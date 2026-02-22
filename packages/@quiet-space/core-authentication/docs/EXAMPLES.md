# Authentication Module Usage Examples

## Table of Contents

- [Basic Authentication](#basic-authentication)
- [Multi-Factor Authentication](#multi-factor-authentication)
- [Provider Management](#provider-management)
- [Configuration Management](#configuration-management)
- [Error Handling](#error-handling)
- [Security Integration](#security-integration)
- [React Integration](#react-integration)
- [Advanced Patterns](#advanced-patterns)

## Basic Authentication

### Simple Login Example

```typescript
import { AuthModuleFactory, AuthProviderType } from '@quiet-space/core-authentication';

async function basicLogin() {
  try {
    // Create authentication orchestrator
    const auth = await AuthModuleFactory.createForEnvironment('production');
    
    // Authenticate user
    const result = await auth.authenticate('default', {
      email: 'user@example.com',
      password: 'secure-password'
    });
    
    if (result.success) {
      const session = result.data;
      console.log('Login successful:', session.user);
      
      // Use session data
      console.log('User ID:', session.user.id);
      console.log('Token expires:', session.token.expiresAt);
      
      return session;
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
basicLogin()
  .then(session => {
    // User is authenticated
  })
  .catch(error => {
    // Handle error
  });
```

### Custom Configuration Example

```typescript
import { AuthModuleFactory, AuthProviderType, DEFAULT_AUTH_CONFIG } from '@quiet-space/core-authentication';

async function loginWithCustomConfig() {
  // Create orchestrator with custom configuration
  const auth = await AuthModuleFactory.createWithConfig({
    provider: AuthProviderType.JWT,
    tokenRefreshInterval: 600000, // 10 minutes
    sessionTimeout: 7200000, // 2 hours
    maxLoginAttempts: 3,
    enableRateLimiting: true,
    rateLimitWindow: 600000, // 10 minutes
    rateLimitMaxAttempts: 5
  });
  
  const result = await auth.authenticate('default', {
    email: 'user@example.com',
    password: 'password'
  });
  
  return result;
}
```

### Session Management Example

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

async function sessionManagement() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  // Get current session
  const currentSession = await auth.getCurrentSession();
  
  if (currentSession) {
    console.log('User is currently authenticated');
    console.log('Session expires:', currentSession.token.expiresAt);
    
    // Check if session is expiring soon
    const timeToExpiry = currentSession.token.expiresAt.getTime() - Date.now();
    const fiveMinutes = 5 * 60 * 1000; // 5 minutes in milliseconds
    
    if (timeToExpiry < fiveMinutes) {
      console.log('Session expiring soon, consider refresh');
      // Implement refresh logic here
    }
  } else {
    console.log('No active session');
  }
  
  return currentSession;
}
```

## Multi-Factor Authentication

### TOTP Enrollment Example

```typescript
import { createDefaultMFAOrchestrator, MFAMethodType } from '@quiet-space/core-authentication';

async function enrollTOTP() {
  const mfa = createDefaultMFAOrchestrator();
  
  try {
    // Get available methods for user
    const availableMethods = await mfa.getAvailableMethods('user-123');
    console.log('Available MFA methods:', availableMethods);
    
    // Enroll TOTP method
    const enrollmentResult = await mfa.enrollMethod('user-123', MFAMethodType.TOTP, {
      secret: 'JBSWY3DPEHPK3PXP', // This would be generated
      label: 'My Phone',
      algorithm: 'SHA1'
    });
    
    if (enrollmentResult.success) {
      console.log('TOTP enrollment successful');
      console.log('Backup codes:', enrollmentResult.data.backupCodes);
      
      // Show QR code to user (in real app)
      if (enrollmentResult.data.qrCode) {
        console.log('QR Code for scanning:', enrollmentResult.data.qrCode);
      }
    } else {
      console.error('TOTP enrollment failed:', enrollmentResult.error);
    }
  } catch (error) {
    console.error('MFA enrollment error:', error);
    throw error;
  }
}

enrollTOTP();
```

### MFA Verification Example

```typescript
import { createDefaultMFAOrchestrator, MFAMethodType } from '@quiet-space/core-authentication';

async function verifyMFA() {
  const mfa = createDefaultMFAOrchestrator();
  
  try {
    // Send verification challenge
    const verificationResult = await mfa.verifyChallenge('user-123', MFAMethodType.TOTP, {
      code: '123456' // User enters this from their authenticator app
    });
    
    if (verificationResult.success) {
      console.log('MFA verification successful');
      
      if (verificationResult.data.newToken) {
        console.log('New token issued:', verificationResult.data.newToken);
        // Update user session with new token
      }
    } else {
      console.error('MFA verification failed:', verificationResult.error);
    }
  } catch (error) {
    console.error('MFA verification error:', error);
    throw error;
  }
}

verifyMFA();
```

### SMS MFA Example

```typescript
import { createCustomMFAOrchestrator, MFAMethodType } from '@quiet-space/core-authentication';

async function enrollSMS() {
  const mfa = createCustomMFAOrchestrator({
    smsService: {
      provider: 'twilio', // SMS provider
      apiKey: 'your-api-key',
      fromNumber: '+1234567890'
    }
  });
  
  try {
    const enrollmentResult = await mfa.enrollMethod('user-123', MFAMethodType.SMS, {
      phoneNumber: '+1234567890',
      countryCode: '+1'
    });
    
    if (enrollmentResult.success) {
      console.log('SMS MFA enrollment successful');
    } else {
      console.error('SMS MFA enrollment failed:', enrollmentResult.error);
    }
  } catch (error) {
    console.error('SMS enrollment error:', error);
    throw error;
  }
}

enrollSMS();
```

## Provider Management

### Custom Provider Registration

```typescript
import { ProviderManager, createDefaultAuthOrchestrator } from '@quiet-space/core-authentication';
import type { IAuthenticator, AuthCredentials, AuthResult } from '@quiet-space/core-authentication';

// Custom LDAP provider
class LDAPAuthProvider implements IAuthenticator {
  readonly name = 'ldap';
  
  async authenticate(credentials: AuthCredentials): Promise<AuthResult> {
    try {
      // Implement LDAP authentication logic
      const ldapResult = await this.authenticateWithLDAP(credentials);
      
      if (ldapResult.success) {
        return {
          success: true,
          data: {
            user: ldapResult.user,
            token: ldapResult.token,
            expiresAt: new Date(Date.now() + 3600000) // 1 hour
          }
        };
      } else {
        return {
          success: false,
          error: {
            type: 'credentials_invalid',
            message: 'LDAP authentication failed',
            code: 'LDAP_AUTH_FAILED'
          }
        };
      }
    } catch (error) {
      return {
        success: false,
        error: {
          type: 'network_error',
          message: 'LDAP connection failed',
          code: 'LDAP_CONNECTION_ERROR'
        }
      };
    }
  }
  
  private async authenticateWithLDAP(credentials: AuthCredentials) {
    // Implement actual LDAP authentication
    // This is just a placeholder
    console.log('Authenticating with LDAP:', credentials.email);
    return { success: false, error: { message: 'Not implemented' } };
  }
}

async function setupCustomProvider() {
  const auth = await createDefaultAuthOrchestrator();
  
  // Register custom provider
  const ldapProvider = new LDAPAuthProvider();
  auth.registerProvider('ldap', ldapProvider);
  
  console.log('Custom LDAP provider registered');
  
  // Use custom provider
  const result = await auth.authenticate('ldap', {
    email: 'user@company.com',
    password: 'password'
  });
  
  return result;
}

setupCustomProvider();
```

### OAuth Provider Example

```typescript
import { createDefaultAuthOrchestrator, OAuthAuthProvider } from '@quiet-space/core-authentication';

async function setupOAuthProvider() {
  const auth = await createDefaultAuthOrchestrator();
  
  // Configure OAuth provider
  const oauthProvider = new OAuthAuthProvider({
    clientId: 'your-oauth-client-id',
    clientSecret: 'your-oauth-client-secret',
    authorizationUrl: 'https://github.com/login/oauth/authorize',
    tokenUrl: 'https://github.com/login/oauth/access_token',
    scopes: ['user:email', 'read:org'],
    redirectUri: 'http://localhost:3000/auth/callback'
  });
  
  // Register provider
  auth.registerProvider('github', oauthProvider);
  
  // Start OAuth flow
  const authUrl = oauthProvider.getAuthorizationUrl({
    state: 'random-state-string',
    responseType: 'code'
  });
  
  console.log('Redirect to OAuth URL:', authUrl);
  return authUrl;
}

setupOAuthProvider();
```

## Configuration Management

### Environment-Based Configuration

```typescript
import { loadAuthConfiguration, createEnvironmentAuthConfig } from '@quiet-space/core-authentication';

async function loadConfiguration() {
  // Load configuration from files and environment
  const configMap = await loadAuthConfiguration({
    environment: 'production',
    configPath: './config/auth',
    envPrefix: 'AUTH_'
  });
  
  // Convert to configuration object
  const config = createEnvironmentAuthConfig(configMap);
  
  console.log('Loaded configuration:', config);
  return config;
}

// Usage in environment
process.env.AUTH_PROVIDER = 'oauth';
process.env.AUTH_CLIENT_ID = 'your-client-id';
process.env.AUTH_SESSION_TIMEOUT = '3600000';
```

### Configuration Validation

```typescript
import { validateAuthConfig, AuthProviderType } from '@quiet-space/core-authentication';

function validateAndCreateConfig() {
  const config = {
    provider: AuthProviderType.JWT,
    tokenRefreshInterval: -1, // Invalid negative value
    sessionTimeout: 0, // Invalid zero value
    maxLoginAttempts: 0 // Invalid zero value
  };
  
  const validation = validateAuthConfig(config);
  
  if (!validation.success) {
    console.error('Configuration validation failed:');
    validation.errors?.forEach(error => {
      console.error(`- ${error.field}: ${error.message}`);
    });
    
    // Apply defaults for invalid values
    config.tokenRefreshInterval = 300000; // 5 minutes default
    config.sessionTimeout = 3600000; // 1 hour default
    config.maxLoginAttempts = 5; // 5 attempts default
  }
  
  console.log('Validated configuration:', config);
  return config;
}

validateAndCreateConfig();
```

## Error Handling

### Comprehensive Error Handling

```typescript
import { 
  AuthModuleFactory, 
  AuthErrorType, 
  createAuthenticationError 
} from '@quiet-space/core-authentication';

async function robustAuthentication() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    const result = await auth.authenticate('default', {
      email: 'user@example.com',
      password: 'wrong-password'
    });
    
    if (!result.success) {
      // Handle specific error types
      switch (result.error?.type) {
        case AuthErrorType.CREDENTIALS_INVALID:
          console.log('Invalid credentials - check email/password');
          break;
          
        case AuthErrorType.ACCOUNT_LOCKED:
          console.log('Account locked - contact support');
          break;
          
        case AuthErrorType.RATE_LIMITED:
          console.log('Rate limited - try again later');
          const retryAfter = result.error.details?.retryAfter;
          if (retryAfter) {
            console.log(`Retry after: ${new Date(retryAfter)}`);
          }
          break;
          
        case AuthErrorType.TOKEN_EXPIRED:
          console.log('Token expired - refreshing...');
          // Implement token refresh logic
          break;
          
        default:
          console.log('Authentication failed:', result.error?.message);
          break;
      }
      
      throw createAuthenticationError(
        result.error?.type || AuthErrorType.UNKNOWN_ERROR,
        result.error?.message || 'Authentication failed',
        result.error?.code
      );
    }
    
    // Success case
    console.log('Authentication successful');
    return result;
    
  } catch (error) {
    // Handle unexpected errors
    console.error('Unexpected authentication error:', error);
    
    throw createAuthenticationError(
      AuthErrorType.UNKNOWN_ERROR,
      'Unexpected authentication error',
      'UNEXPECTED_ERROR',
      { originalError: error.message }
    );
  }
}

robustAuthentication();
```

### Error Recovery Patterns

```typescript
import { AuthModuleFactory, AuthErrorType } from '@quiet-space/core-authentication';

async function authenticationWithRetry() {
  const auth = await AuthModuleFactory.createForEnvironment();
  let attempts = 0;
  const maxAttempts = 3;
  
  while (attempts < maxAttempts) {
    try {
      const result = await auth.authenticate('default', {
        email: 'user@example.com',
        password: 'password'
      });
      
      if (result.success) {
        console.log('Authentication successful on attempt', attempts + 1);
        return result;
      }
      
      // Handle specific error types
      if (result.error?.type === AuthErrorType.RATE_LIMITED) {
        const retryAfter = result.error.details?.retryAfter;
        if (retryAfter) {
          const waitTime = new Date(retryAfter).getTime() - Date.now();
          console.log(`Rate limited. Retrying after ${waitTime}ms`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
          attempts--; // Don't count this as an attempt
          continue;
        }
      }
      
      console.error(`Attempt ${attempts + 1} failed:`, result.error.message);
      attempts++;
      
      // Wait before retry (exponential backoff)
      const backoffTime = Math.pow(2, attempts) * 1000; // 2^n seconds
      console.log(`Waiting ${backoffTime}ms before retry...`);
      await new Promise(resolve => setTimeout(resolve, backoffTime));
      
    } catch (error) {
      console.error(`Attempt ${attempts + 1} threw error:`, error);
      attempts++;
      
      // For network errors, wait longer
      if (error.message.includes('network') || error.message.includes('timeout')) {
        const networkBackoff = Math.pow(2, attempts) * 2000; // Longer backoff for network
        await new Promise(resolve => setTimeout(resolve, networkBackoff));
      }
    }
  }
  
  throw new Error('Authentication failed after maximum attempts');
}

authenticationWithRetry();
```

## Security Integration

### Rate Limiting Implementation

```typescript
import { AuthModuleFactory, DefaultRateLimitConfigs } from '@quiet-space/core-authentication';

async function rateLimitedAuthentication() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    const result = await auth.authenticate('default', {
      email: 'user@example.com',
      password: 'password'
    });
    
    if (result.success) {
      console.log('Authentication successful');
      return result;
    } else {
      // Check if rate limited
      if (result.error?.type === 'rate_limited') {
        const retryAfter = result.error.details?.retryAfter;
        if (retryAfter) {
          const waitTime = new Date(retryAfter).getTime() - Date.now();
          console.log(`Rate limited. Retry after ${Math.ceil(waitTime / 1000 / 60)} minutes`);
          
          // Show user-friendly message
          throw new Error(`Too many login attempts. Please try again in ${Math.ceil(waitTime / 1000 / 60)} minutes.`);
        }
      }
      
      throw result.error;
    }
  } catch (error) {
    console.error('Authentication error:', error);
    throw error;
  }
}

rateLimitedAuthentication();
```

### Security Headers Validation

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

async function secureAuthentication() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  // Simulate secure headers validation
  const secureHeaders = {
    'x-forwarded-for': 'https://yourapp.com',
    'x-real-ip': '192.168.1.100',
    'user-agent': 'Mozilla/5.0 (compatible; AuthBot/1.0)'
  };
  
  try {
    const result = await auth.authenticate('default', {
      email: 'user@example.com',
      password: 'password',
      // Pass security context for validation
      _securityContext: {
        headers: secureHeaders,
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0...'
      }
    });
    
    if (result.success) {
      console.log('Authentication with security validation successful');
      return result;
    } else {
      console.error('Security validation failed:', result.error);
      throw result.error;
    }
  } catch (error) {
    console.error('Secure authentication error:', error);
    throw error;
  }
}

secureAuthentication();
```

## React Integration

### Custom Hook Example

```typescript
import { useState, useCallback, useEffect } from 'react';
import { authService } from '../services/AuthenticationService';

function useCustomAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  
  // Initialize on mount
  useEffect(() => {
    authService.initialize();
  }, []);
  
  // Listen to auth events
  useEffect(() => {
    const handleAuthEvent = (event) => {
      switch (event.type) {
        case 'auth:login':
          setUser(event.data?.user);
          break;
        case 'auth:logout':
          setUser(null);
          break;
        case 'auth:error':
          setError(event.error?.message || 'Authentication error');
          break;
      }
    };
    
    authService.addEventListener('auth:login', handleAuthEvent);
    authService.addEventListener('auth:logout', handleAuthEvent);
    authService.addEventListener('auth:error', handleAuthEvent);
    
    return () => {
      authService.removeEventListener('auth:login', handleAuthEvent);
      authService.removeEventListener('auth:logout', handleAuthEvent);
      authService.removeEventListener('auth:error', handleAuthEvent);
    };
  }, []);
  
  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await authService.authenticate({ email, password });
      if (result.success) {
        setUser(result.data?.user);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const logout = useCallback(async () => {
    setIsLoading(true);
    await authService.logout();
    setUser(null);
    setIsLoading(false);
  }, []);
  
  return {
    user,
    isLoading,
    error,
    login,
    logout
  };
}
```

### Authentication Provider Component

```typescript
import React, { createContext, useContext, useReducer } from 'react';
import { authService } from '../services/AuthenticationService';

// Auth context
const AuthContext = createContext<any>(null);

// Auth reducer
function authReducer(state: any, action: any) {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, isLoading: false, user: action.payload, error: null };
    case 'LOGIN_ERROR':
      return { ...state, isLoading: false, error: action.payload, user: null };
    case 'LOGOUT':
      return { ...state, user: null, error: null };
    default:
      return state;
  }
}

// Auth provider component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, { user: null, isLoading: false, error: null });
  
  // Initialize auth service
  useEffect(() => {
    authService.initialize();
  }, []);
  
  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  
  return context;
}
```

## Advanced Patterns

### Multi-Provider Strategy

```typescript
import { AuthModuleFactory, createCompleteAuthService } from '@quiet-space/core-authentication';

async function multiProviderAuth() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    // Try JWT provider first
    let result = await auth.authenticate('jwt', {
      email: 'user@example.com',
      password: 'password'
    });
    
    // If JWT fails, try OAuth
    if (!result.success) {
      console.log('JWT auth failed, trying OAuth...');
      result = await auth.authenticate('oauth', {
        email: 'user@example.com',
        password: 'password'
      });
    }
    
    // If OAuth fails, try SAML
    if (!result.success) {
      console.log('OAuth auth failed, trying SAML...');
      result = await auth.authenticate('saml', {
        email: 'user@example.com',
        password: 'password'
      });
    }
    
    if (result.success) {
      console.log('Authentication successful with provider:', result.data?.provider);
      return result;
    } else {
      console.error('All providers failed');
      throw new Error('Unable to authenticate with any provider');
    }
  } catch (error) {
    console.error('Multi-provider authentication error:', error);
    throw error;
  }
}

multiProviderAuth();
```

### Token Management

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

async function tokenManagement() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    // Get current session
    const currentSession = await auth.getCurrentSession();
    
    if (currentSession) {
      const token = currentSession.token;
      const now = new Date();
      const expiresAt = token.expiresAt;
      
      // Check if token is expiring soon (within 5 minutes)
      const fiveMinutes = 5 * 60 * 1000;
      const timeToExpiry = expiresAt.getTime() - now.getTime();
      
      if (timeToExpiry < fiveMinutes && timeToExpiry > 0) {
        console.log('Token expiring soon, refreshing...');
        
        // Refresh token
        const refreshResult = await auth.refreshToken();
        
        if (refreshResult?.success) {
          console.log('Token refreshed successfully');
          return refreshResult.data;
        } else {
          console.log('Token refresh failed, user may need to re-authenticate');
          // Force re-authentication
          await auth.globalSignout();
          throw new Error('Token expired and refresh failed');
        }
      } else if (timeToExpiry <= 0) {
        console.log('Token expired, forcing re-authentication');
        await auth.globalSignout();
        throw new Error('Token expired, please login again');
      } else {
        console.log('Token is valid, expires in:', timeToExpiry);
        return currentSession;
      }
    } else {
      console.log('No active session');
      return null;
    }
  } catch (error) {
    console.error('Token management error:', error);
    throw error;
  }
}

tokenManagement();
```

### Session Timeout Handling

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

async function sessionTimeoutHandling() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    const session = await auth.getCurrentSession();
    
    if (session) {
      const now = new Date();
      const sessionStart = session.createdAt || now;
      const maxSessionDuration = 30 * 60 * 1000; // 30 minutes
      const sessionAge = now.getTime() - sessionStart.getTime();
      
      if (sessionAge > maxSessionDuration) {
        console.log('Session expired due to timeout');
        await auth.globalSignout();
        
        // Notify user
        throw new Error('Session expired due to inactivity');
      } else {
        // Session is still valid
        const remainingTime = maxSessionDuration - sessionAge;
        const remainingMinutes = Math.floor(remainingTime / (60 * 1000));
        
        console.log(`Session valid for ${remainingMinutes} more minutes`);
        return session;
      }
    } else {
      console.log('No active session');
      return null;
    }
  } catch (error) {
    console.error('Session timeout handling error:', error);
    throw error;
  }
}

sessionTimeoutHandling();
```

### Audit Logging

```typescript
import { AuthModuleFactory } from '@quiet-space/core-authentication';

async function auditLogging() {
  const auth = await AuthModuleFactory.createForEnvironment();
  
  try {
    // Enable audit logging for authentication
    const result = await auth.authenticate('default', {
      email: 'user@example.com',
      password: 'password',
      _auditContext: {
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        sessionId: 'audit-session-123',
        requestId: 'req-456'
      }
    });
    
    if (result.success) {
      console.log('Authentication successful with audit logging');
      
      // Log successful authentication
      const logger = auth.getLogger?.();
      if (logger) {
        logger.log({
          type: 'login_success',
          timestamp: new Date(),
          details: {
            userId: result.data?.user?.id,
            provider: 'default',
            sessionId: 'audit-session-123'
          }
        });
      }
      
      return result;
    } else {
      // Log failed authentication
      const logger = auth.getLogger?.();
      if (logger) {
        logger.log({
          type: 'login_failure',
          timestamp: new Date(),
          details: {
            userId: 'user@example.com',
            provider: 'default',
            error: result.error?.type,
            sessionId: 'audit-session-123'
          }
        });
      }
      
      throw result.error;
    }
  } catch (error) {
    console.error('Audit authentication error:', error);
    throw error;
  }
}

auditLogging();
```

---

These examples demonstrate comprehensive usage patterns for the authentication module. For more detailed API information, see the [API Documentation](./API.md).
