# 🏗️ Architecture Patterns - Consolidated Guide

## 🎯 Overview

This document consolidates all architectural patterns, principles, and implementation strategies from the QuietSpace Frontend development efforts, providing a comprehensive guide for enterprise-grade architecture.

## 📊 Current State Analysis

### **Core Modules Dependencies**

Based on package.json analysis:

| Dependent Module | Current Dependencies | Coupling Level | Priority |
|------------------|---------------------|------------------|-----------|
| **core-network** | core-error, core-dependency-injection | Medium | HIGH |
| **core-websocket** | core-caching, core-logging | High | HIGH |
| **core-data-service** | *(no direct deps)* | Low | MEDIUM |
| **core-authentication** | *(no direct deps)* | Low | MEDIUM |
| **core-caching** | *(no direct deps)* | Low | LOW |
| **core-logging** | *(no direct deps)* | Low | LOW |
| **core-error** | *(no direct deps)* | Low | LOW |
| **core-dependency-injection** | *(no direct deps)* | Low | LOW |
| **core-state-management** | *(no direct deps)* | Low | LOW |
| **core-theming** | *(no direct deps)* | Low | LOW |

### **Key Findings**
- **Low overall coupling**: Most modules are already well-isolated
- **Primary concerns**: core-websocket and core-network have direct dependencies
- **Good foundation**: Strong BlackBox pattern already in place
- **DI ready**: core-dependency-injection module available for binding

## 🏗️ Target Architecture

### **Before (Current)**
```
core-websocket → core-caching (direct import)
               → core-logging (direct import)

core-network → core-error (direct import)
             → core-dependency-injection (direct import)
```

### **After (Target)**
```
core-websocket → ICacheProvider (from core-contracts)
               → ILogger (from core-contracts)

core-network → IErrorHandler (from core-contracts)
             → core-dependency-injection (for DI only)
```

## 🎯 SOLID Principles Implementation

### **1. Single Responsibility Principle (SRP)**

#### **Authentication Module Example**

```typescript
// ✅ GOOD: Focused service responsibilities
class TOTPService {
  // Only handles TOTP authentication
  generateSecret(): string { /* ... */ }
  verifyToken(token: string, secret: string): boolean { /* ... */ }
}

class SMSService {
  // Only handles SMS verification
  sendSMS(phoneNumber: string, code: string): Promise<void> { /* ... */ }
  verifyCode(code: string, expectedCode: string): boolean { /* ... */ }
}

class MFAOrchestrator {
  // Only coordinates MFA services
  async authenticate(credentials: MFACredentials): Promise<AuthResult> { /* ... */ }
}
```

#### **Caching Module Example**

```typescript
// ✅ GOOD: Separated cache concerns
interface ICacheProvider {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttl?: number): Promise<void>;
  delete(key: string): Promise<void>;
}

interface ICacheStatistics {
  getHitRate(): number;
  getMissRate(): number;
  getEvictionCount(): number;
}

interface ICacheEviction {
  evict(entries: CacheEntry[]): CacheEntry[];
}
```

### **2. Open/Closed Principle (OCP)**

#### **Strategy Pattern for Authentication**

```typescript
// ✅ GOOD: Open for extension, closed for modification
interface IAuthProvider {
  authenticate(credentials: AuthCredentials): Promise<AuthResult>;
}

class JWTAuthProvider implements IAuthProvider {
  async authenticate(credentials: JWTCredentials): Promise<AuthResult> { /* ... */ }
}

class OAuthProvider implements IAuthProvider {
  async authenticate(credentials: OAuthCredentials): Promise<AuthResult> { /* ... */ }
}

class SAMLProvider implements IAuthProvider {
  async authenticate(credentials: SAMLCredentials): Promise<AuthResult> { /* ... */ }
}

// New providers can be added without modifying existing code
class LDAPProvider implements IAuthProvider {
  async authenticate(credentials: LDAPOCredentials): Promise<AuthResult> { /* ... */ }
}
```

#### **Plugin Architecture for Theming**

```typescript
// ✅ GOOD: Extensible theme system
interface IThemePlugin {
  name: string;
  version: string;
  apply(theme: Theme): Theme;
  validate(theme: Theme): ValidationResult;
}

class DarkModePlugin implements IThemePlugin {
  name = 'dark-mode';
  version = '1.0.0';
  
  apply(theme: Theme): Theme {
    return { ...theme, mode: 'dark' };
  }
  
  validate(theme: Theme): ValidationResult {
    return { isValid: true, errors: [] };
  }
}
```

### **3. Liskov Substitution Principle (LSP)**

#### **Cache Provider Hierarchy**

```typescript
// ✅ GOOD: Subtypes can replace base types
abstract class BaseCacheProvider implements ICacheProvider {
  abstract get<T>(key: string): Promise<T | null>;
  abstract set<T>(key: string, value: T, ttl?: number): Promise<void>;
  abstract delete(key: string): Promise<void>;
  
  // Common functionality
  protected serialize(value: any): string {
    return JSON.stringify(value);
  }
  
  protected deserialize<T>(value: string): T {
    return JSON.parse(value);
  }
}

class MemoryCacheProvider extends BaseCacheProvider {
  private cache = new Map<string, CacheEntry>();
  
  async get<T>(key: string): Promise<T | null> {
    const entry = this.cache.get(key);
    return entry ? this.deserialize<T>(entry.value) : null;
  }
  
  async set<T>(key: string, value: T, ttl = 3600): Promise<void> {
    this.cache.set(key, {
      value: this.serialize(value),
      timestamp: Date.now(),
      ttl
    });
  }
  
  async delete(key: string): Promise<void> {
    this.cache.delete(key);
  }
}

// MemoryCacheProvider can be used anywhere BaseCacheProvider is expected
```

### **4. Interface Segregation Principle (ISP)**

#### **Focused Authentication Interfaces**

```typescript
// ✅ GOOD: Small, focused interfaces
interface IAuthenticator {
  authenticate(credentials: AuthCredentials): Promise<AuthResult>;
}

interface IAuthorizer {
  authorize(user: User, resource: Resource): Promise<AuthDecision>;
}

interface ISessionManager {
  createSession(user: User): Promise<Session>;
  validateSession(sessionId: string): Promise<Session | null>;
  destroySession(sessionId: string): Promise<void>;
}

interface ITokenManager {
  generateToken(user: User): Promise<string>;
  validateToken(token: string): Promise<TokenValidationResult>;
  refreshToken(token: string): Promise<string>;
}

// ❌ AVOID: Large, monolithic interface
interface IAuthService {
  authenticate(credentials: AuthCredentials): Promise<AuthResult>;
  authorize(user: User, resource: Resource): Promise<AuthDecision>;
  createSession(user: User): Promise<Session>;
  validateSession(sessionId: string): Promise<Session | null>;
  destroySession(sessionId: string): Promise<void>;
  generateToken(user: User): Promise<string>;
  validateToken(token: string): Promise<TokenValidationResult>;
  refreshToken(token: string): Promise<string>;
  // ... many more methods
}
```

#### **Focused Network Interfaces**

```typescript
// ✅ GOOD: Specific network concerns
interface IApiClient {
  get<T>(url: string, config?: ApiConfig): Promise<ApiResponse<T>>;
  post<T>(url: string, data?: any, config?: ApiConfig): Promise<ApiResponse<T>>;
  put<T>(url: string, data?: any, config?: ApiConfig): Promise<ApiResponse<T>>;
  delete<T>(url: string, config?: ApiConfig): Promise<ApiResponse<T>>;
}

interface IRetryStrategy {
  shouldRetry(error: Error, attempt: number): boolean;
  getDelay(attempt: number): number;
}

interface IRequestValidator {
  validateRequest(request: ApiRequest): ValidationResult;
  validateResponse(response: ApiResponse): ValidationResult;
}
```

### **5. Dependency Inversion Principle (DIP)**

#### **High-Level Module Depends on Abstractions**

```typescript
// ✅ GOOD: High-level module depends on abstractions
class AuthenticationService {
  constructor(
    private authenticator: IAuthenticator,
    private authorizer: IAuthorizer,
    private sessionManager: ISessionManager,
    private tokenManager: ITokenManager
  ) {}
  
  async login(credentials: AuthCredentials): Promise<LoginResult> {
    const authResult = await this.authenticator.authenticate(credentials);
    if (!authResult.success) {
      return { success: false, error: authResult.error };
    }
    
    const session = await this.sessionManager.createSession(authResult.user!);
    const token = await this.tokenManager.generateToken(authResult.user!);
    
    return { success: true, session, token };
  }
}

// ❌ AVOID: Depends on concrete implementations
class BadAuthService {
  private jwtAuth = new JWTAuthProvider();
  private memorySession = new MemorySessionManager();
  private jwtToken = new JWTTokenManager();
  
  // ... tightly coupled to specific implementations
}
```

#### **Dependency Injection Configuration**

```typescript
// ✅ GOOD: DI container with abstractions
container.register<IAuthenticator>('authenticator', {
  useFactory: (container) => {
    const config = container.resolve<AuthConfig>('authConfig');
    return new JWTAuthProvider(config);
  }
});

container.register<IAuthorizer>('authorizer', {
  useClass: RBACAuthorizer
});

container.register<ISessionManager>('sessionManager', {
  useClass: RedisSessionManager
});

container.register<ITokenManager>('tokenManager', {
  useClass: JWTTokenManager
});
```

## 📦 Black Box Module Pattern

### **1. Clean Public API**

```typescript
// ✅ GOOD: Only export interfaces and factories
// packages/core-authentication/index.ts
export type { 
  AuthConfig, 
  AuthResult, 
  AuthCredentials,
  User,
  Session
} from './types';

export { AuthModuleFactory } from './AuthModuleFactory';
export { AuthOrchestrator } from './AuthOrchestrator';

// Factory functions for clean instantiation
export const createAuthService = async (config: AuthConfig): Promise<AuthOrchestrator> => {
  return AuthModuleFactory.createWithConfig(config);
};

// ❌ AVOID: Exposing implementation details
export { InternalAuthService, PrivateValidator } from './internal';
export { ConcreteCacheProvider } from './providers/concrete';
```

### **2. Hidden Implementation Details**

```typescript
// ✅ GOOD: Implementation details are private
// packages/core-authentication/src/internal/AuthService.ts
class InternalAuthService {
  // Private implementation details
  private validateInternal(): boolean { /* ... */ }
  private processInternal(): void { /* ... */ }
}

// Only exposed through public interface
export class AuthOrchestrator implements IAuthenticator {
  private internalService = new InternalAuthService();
  
  async authenticate(credentials: AuthCredentials): Promise<AuthResult> {
    // Use internal service without exposing it
    return this.internalService.processCredentials(credentials);
  }
}
```

## 🔄 Dependency Abstraction Patterns

### **1. Contract-Based Dependencies**

```typescript
// ✅ GOOD: Shared contracts in core-contracts
// packages/core-contracts/src/ICacheProvider.ts
export interface ICacheProvider {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttl?: number): Promise<void>;
  delete(key: string): Promise<void>;
  clear(): Promise<void>;
}

// packages/core-contracts/src/ILogger.ts
export interface ILogger {
  info(message: string, context?: LogContext): void;
  warn(message: string, context?: LogContext): void;
  error(message: string, error?: Error, context?: LogContext): void;
  debug(message: string, context?: LogContext): void;
}

// packages/core-contracts/src/IErrorHandler.ts
export interface IErrorHandler {
  handle(error: Error, context?: ErrorContext): Promise<ErrorHandlingResult>;
  canHandle(error: Error): boolean;
}
```

### **2. Provider Pattern Implementation**

```typescript
// ✅ GOOD: Provider pattern for loose coupling
class WebSocketManager {
  constructor(
    private cacheProvider: ICacheProvider,
    private logger: ILogger,
    private errorHandler: IErrorHandler
  ) {}
  
  async connect(): Promise<void> {
    try {
      this.logger.info('Connecting to WebSocket');
      
      // Use cache provider without knowing implementation
      const cachedConfig = await this.cacheProvider.get<WebSocketConfig>('ws-config');
      
      // Connection logic here
    } catch (error) {
      // Use error handler without knowing implementation
      await this.errorHandler.handle(error, { operation: 'websocket-connect' });
    }
  }
}
```

## 🏗️ Module Architecture Patterns

### **1. Split Module Architecture**

```
@quiet-space/
├── core-authentication/           # Main authentication package
│   ├── essentials/              # Core auth functionality
│   ├── orchestrator/           # Auth orchestration
│   ├── jwt-provider/           # JWT authentication
│   ├── totp/                  # MFA/TOTP services
│   └── rate-limiter/           # Rate limiting
├── core-auth-basic/            # Basic authentication wrapper
├── core-auth-mfa/              # MFA authentication wrapper
├── core-auth-providers/         # Provider authentication wrapper
└── core-auth-security/          # Security authentication wrapper
```

### **2. Wrapper Module Pattern**

```typescript
// ✅ GOOD: Focused wrapper modules
// packages/core-auth-basic/src/index.ts
import { 
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData,
  extractAuthError,
  AUTH_VERSION
} from '@quiet-space/core-authentication/essentials';

// Re-export with module-specific version
export { 
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData,
  extractAuthError 
};

export const AUTH_BASIC_VERSION = '1.0.0';

// Module-specific utilities
export const createBasicAuth = async (environment?: string) => {
  const config = validateAuthConfig({ environment });
  return AuthModuleFactory.createWithConfig(config);
};
```

## 🧪 Testing Architecture Patterns

### **1. Test Pyramid Structure**

```
tests/
├── unit/                    # Fast, isolated tests
│   ├── services/
│   ├── utilities/
│   └── components/
├── integration/             # Medium-speed integration tests
│   ├── module-interactions/
│   ├── api-integration/
│   └── database-integration/
└── e2e/                     # Slow, end-to-end tests
    ├── user-workflows/
    ├── authentication-flows/
    └── performance-tests/
```

### **2. Test Double Patterns**

```typescript
// ✅ GOOD: Test doubles for isolation
class MockCacheProvider implements ICacheProvider {
  private cache = new Map<string, any>();
  
  async get<T>(key: string): Promise<T | null> {
    return this.cache.get(key) || null;
  }
  
  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    this.cache.set(key, value);
  }
  
  async delete(key: string): Promise<void> {
    this.cache.delete(key);
  }
  
  async clear(): Promise<void> {
    this.cache.clear();
  }
}

// Usage in tests
describe('WebSocketManager', () => {
  let mockCache: MockCacheProvider;
  let mockLogger: MockLogger;
  let webSocketManager: WebSocketManager;
  
  beforeEach(() => {
    mockCache = new MockCacheProvider();
    mockLogger = new MockLogger();
    webSocketManager = new WebSocketManager(mockCache, mockLogger);
  });
  
  test('should connect successfully', async () => {
    await webSocketManager.connect();
    expect(mockLogger.info).toHaveBeenCalledWith('Connecting to WebSocket');
  });
});
```

## 📊 Performance Architecture Patterns

### **1. Lazy Loading Architecture**

```typescript
// ✅ GOOD: Lazy loading for performance
class AuthenticationManager {
  private totpService: UnifiedTOTPService | null = null;
  private rateLimiter: AuthRateLimiter | null = null;
  
  async getTOTPService(): Promise<UnifiedTOTPService> {
    if (!this.totpService) {
      const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
      this.totpService = new UnifiedTOTPService();
    }
    return this.totpService;
  }
  
  async getRateLimiter(): Promise<AuthRateLimiter> {
    if (!this.rateLimiter) {
      const { AuthRateLimiter } = await import('@quiet-space/core-authentication/rate-limiter');
      this.rateLimiter = new AuthRateLimiter();
    }
    return this.rateLimiter;
  }
}
```

### **2. Caching Architecture**

```typescript
// ✅ GOOD: Multi-level caching strategy
class CacheManager {
  private memoryCache: ICacheProvider;
  private redisCache: ICacheProvider;
  private cdnCache: ICacheProvider;
  
  constructor(
    memoryCache: ICacheProvider,
    redisCache: ICacheProvider,
    cdnCache: ICacheProvider
  ) {
    this.memoryCache = memoryCache;
    this.redisCache = redisCache;
    this.cdnCache = cdnCache;
  }
  
  async get<T>(key: string): Promise<T | null> {
    // L1: Memory cache (fastest)
    let result = await this.memoryCache.get<T>(key);
    if (result) return result;
    
    // L2: Redis cache (fast)
    result = await this.redisCache.get<T>(key);
    if (result) {
      await this.memoryCache.set(key, result);
      return result;
    }
    
    // L3: CDN cache (slowest)
    result = await this.cdnCache.get<T>(key);
    if (result) {
      await this.redisCache.set(key, result);
      await this.memoryCache.set(key, result);
      return result;
    }
    
    return null;
  }
}
```

## 🔄 Migration Architecture Patterns

### **1. Strangler Fig Pattern**

```typescript
// ✅ GOOD: Gradual migration with compatibility layer
class LegacyAuthServiceAdapter implements IAuthenticator {
  private legacyService: LegacyAuthService;
  private newService: AuthOrchestrator;
  
  constructor(legacyService: LegacyAuthService, newService: AuthOrchestrator) {
    this.legacyService = legacyService;
    this.newService = newService;
  }
  
  async authenticate(credentials: AuthCredentials): Promise<AuthResult> {
    // Check if user is in new system
    if (await this.isNewUser(credentials.username)) {
      console.warn('Using legacy authentication for user:', credentials.username);
      return this.legacyService.authenticate(credentials);
    }
    
    // Use new system
    return this.newService.authenticate(credentials);
  }
  
  private async isNewUser(username: string): Promise<boolean> {
    // Logic to determine which system to use
    return !await this.newService.userExists(username);
  }
}
```

### **2. Feature Flag Architecture**

```typescript
// ✅ GOOD: Feature flags for gradual rollout
class FeatureAwareAuthService {
  constructor(
    private legacyService: LegacyAuthService,
    private newService: AuthOrchestrator,
    private featureFlags: IFeatureFlagService
  ) {}
  
  async authenticate(credentials: AuthCredentials): Promise<AuthResult> {
    const useNewAuth = await this.featureFlags.isEnabled('new-authentication');
    
    if (useNewAuth) {
      return this.newService.authenticate(credentials);
    } else {
      return this.legacyService.authenticate(credentials);
    }
  }
}
```

## 🎯 Best Practices Summary

### **Do's**
- ✅ Follow SOLID principles consistently
- ✅ Use dependency injection for loose coupling
- ✅ Implement Black Box pattern for clean APIs
- ✅ Create focused, single-responsibility modules
- ✅ Use interfaces for all external dependencies
- ✅ Implement comprehensive testing strategy
- ✅ Monitor performance and bundle sizes
- ✅ Use feature flags for gradual migration

### **Don'ts**
- ❌ Create circular dependencies between modules
- ❌ Expose implementation details in public APIs
- ❌ Mix concerns within single modules
- ❌ Skip testing for edge cases
- ❌ Ignore performance implications
- ❌ Use concrete dependencies directly
- ❌ Create monolithic interfaces
- ❌ Skip documentation for architectural decisions

## 📚 Additional Resources

- [Bundle Optimization Guide](../main-app/docs/BUNDLE_OPTIMIZATION_CONSOLIDATED.md)
- [Authentication Implementation Patterns](../core-authentication/docs/IMPLEMENTATION_PATTERNS.md)
- [Migration Guide](./MIGRATION_GUIDE.md)
- [Testing Patterns Guide](./TESTING_PATTERNS.md)

---

*This consolidated document combines patterns from SPLIT_MODULE_ARCHITECTURE_GUIDE.md and IMPLEMENTATION_PLAN_DEPENDENCY_ABSTRACTION.md*
