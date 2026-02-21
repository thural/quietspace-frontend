# Implementation Plan: Abstracting Inter-Module Dependencies in QuietSpace Core Modules

## 🎯 Executive Summary

This implementation plan provides a detailed roadmap for applying the Dependency Inversion Principle (DIP) across QuietSpace's 10 core modules. The goal is to eliminate direct inter-module dependencies by introducing shared contracts, enabling provider swapping, improving testability, and enhancing maintainability while preserving the existing BlackBox pattern and enterprise architecture.

## 📊 Current State Analysis

### **Current Dependencies Identified**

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

All modules → core-contracts (abstractions only)
```

## 📋 Implementation Phases

---

## **Phase 1: Preparation and Analysis (1-2 Days)**

### **1.1 Dependency Mapping**
**Objective**: Create comprehensive dependency graph

**Tasks**:
- [ ] Install dependency analysis tools
- [ ] Generate dependency graph
- [ ] Document current coupling points
- [ ] Identify potential breaking changes

**Commands**:
```bash
# Install dependency analysis tool
yarn add -D dependency-cruiser

# Generate dependency graph
yarn depcruise --include-only '^packages/@quiet-space/' --output-type dot packages/@quiet-space | dot -Tsvg > deps.svg

# Analyze circular dependencies
yarn depcruise --include-only '^packages/@quiet-space/' --output-type json packages/@quiet-space > deps.json
```

**Expected Output**: 
- Visual dependency graph
- List of direct inter-module imports
- Circular dependency analysis
- Coupling metrics

### **1.2 BlackBox Compliance Audit**
**Objective**: Ensure no implementation leakage

**Tasks**:
- [ ] Scan all index.ts files for implementation exports
- [ ] Verify only interfaces/factories are exported
- [ ] Document any compliance violations
- [ ] Create remediation plan for violations

**Checklist**:
```typescript
// ✅ CORRECT: BlackBox exports
export type { ICacheProvider, ICacheServiceManager };
export { createCacheProvider, createCacheServiceManager };

// ❌ INCORRECT: Implementation exports
export { CacheProvider, CacheServiceManager }; // Should not exist
```

### **1.3 Tooling Setup**
**Objective**: Establish architectural enforcement

**Tasks**:
- [ ] Add ESLint rules for architectural compliance
- [ ] Update CI/CD pipeline for dependency validation
- [ ] Create pre-commit hooks for architecture checks

**ESLint Configuration**:
```javascript
// .eslintrc.js
module.exports = {
  rules: {
    'quiet-space/no-direct-module-imports': 'error',
    'quiet-space/blackbox-compliance': 'error',
    'quiet-space/dependency-inversion': 'warn'
  }
};
```

---

## **Phase 2: Create Core Contracts Module (2-3 Days)**

### **2.1 Module Structure Setup**
**Objective**: Create lightweight contracts package

**Directory Structure**:
```
packages/@quiet-space/
└── core-contracts/
    ├── src/
    │   ├── logging/
    │   │   ├── ILogger.ts
    │   │   ├── ILoggingFactory.ts
    │   │   └── index.ts
    │   ├── caching/
    │   │   ├── ICacheProvider.ts
    │   │   ├── ICacheStrategy.ts
    │   │   └── index.ts
    │   ├── error/
    │   │   ├── IErrorHandler.ts
    │   │   ├── IErrorClassifier.ts
    │   │   └── index.ts
    │   ├── network/
    │   │   ├── IApiClient.ts
    │   │   ├── IRetryStrategy.ts
    │   │   └── index.ts
    │   ├── websocket/
    │   │   ├── IWebSocketConnection.ts
    │   │   ├── IConnectionManager.ts
    │   │   └── index.ts
    │   └── index.ts
    ├── package.json
    ├── tsconfig.json
    └── vite.config.ts
```

### **2.2 Package Configuration**
**package.json**:
```json
{
  "name": "@quiet-space/core-contracts",
  "version": "1.0.0",
  "description": "Shared contracts for QuietSpace core modules",
  "private": true,
  "main": "dist/index.cjs.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "sideEffects": false,
  "files": ["dist", "src"],
  "scripts": {
    "build": "vite build",
    "build:watch": "vite build --watch",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {},
  "devDependencies": {
    "typescript": "^5.5.3",
    "vite": "^7.3.1",
    "vite-plugin-dts": "^4.3.0"
  },
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.esm.js",
      "require": "./dist/index.cjs.js"
    }
  }
}
```

### **2.3 Define Core Contracts**

#### **Logging Contracts**
**src/logging/ILogger.ts**:
```typescript
/**
 * Core logging interface for all QuietSpace modules
 */
export interface ILogger {
  /**
   * Log a message with specified level and context
   */
  log(message: string, level: LogLevel, context?: LogContext): void;
  
  /**
   * Log debug message
   */
  debug(message: string, context?: LogContext): void;
  
  /**
   * Log info message
   */
  info(message: string, context?: LogContext): void;
  
  /**
   * Log warning message
   */
  warn(message: string, context?: LogContext): void;
  
  /**
   * Log error message
   */
  error(message: string, error?: Error, context?: LogContext): void;
  
  /**
   * Log critical message
   */
  critical(message: string, error?: Error, context?: LogContext): void;
  
  /**
   * Add persistent context to all subsequent logs
   */
  addContext(key: string, value: any): void;
  
  /**
   * Remove persistent context
   */
  removeContext(key: string): void;
  
  /**
   * Clear all persistent context
   */
  clearContext(): void;
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'critical';

export interface LogContext {
  [key: string]: any;
  userId?: string;
  requestId?: string;
  module?: string;
  component?: string;
  action?: string;
}
```

**src/logging/ILoggingFactory.ts**:
```typescript
/**
 * Factory interface for creating logger instances
 */
export interface ILoggingFactory {
  /**
   * Create a logger with specific context
   */
  createLogger(context: string): ILogger;
  
  /**
   * Create a logger with default context
   */
  createDefaultLogger(): ILogger;
}
```

#### **Caching Contracts**
**src/caching/ICacheProvider.ts**:
```typescript
/**
 * Core caching interface for all QuietSpace modules
 */
export interface ICacheProvider {
  /**
   * Retrieve value from cache
   */
  get<T>(key: string): Promise<T | null>;
  
  /**
   * Store value in cache with optional TTL
   */
  set<T>(key: string, value: T, ttl?: number): Promise<void>;
  
  /**
   * Remove specific key from cache
   */
  delete(key: string): Promise<void>;
  
  /**
   * Clear all cache entries
   */
  clear(): Promise<void>;
  
  /**
   * Check if key exists in cache
   */
  has(key: string): Promise<boolean>;
  
  /**
   * Get cache statistics
   */
  getStats(): Promise<CacheStats>;
  
  /**
   * Set up cache invalidation for pattern
   */
  invalidatePattern(pattern: string): Promise<void>;
}

export interface CacheStats {
  hits: number;
  misses: number;
  hitRate: number;
  size: number;
  maxSize: number;
}
```

**src/caching/ICacheStrategy.ts**:
```typescript
/**
 * Cache eviction strategy interface
 */
export interface ICacheStrategy {
  /**
   * Called when cache needs to evict items
   */
  onAccess<T>(key: string, value: T): void;
  
  /**
   * Called when cache is full
   */
  onEvict<T>(key: string, value: T): void;
  
  /**
   * Strategy name for identification
   */
  readonly name: string;
}
```

#### **Error Handling Contracts**
**src/error/IErrorHandler.ts**:
```typescript
/**
 * Core error handling interface for all QuietSpace modules
 */
export interface IErrorHandler {
  /**
   * Classify error by severity and category
   */
  classify(error: Error): ErrorClassification;
  
  /**
   * Create standardized error with context
   */
  createError(type: ErrorType, message: string, context?: ErrorContext): Error;
  
  /**
   * Get recovery suggestions for error
   */
  getRecoverySuggestions(error: Error): string[];
  
  /**
   * Check if error is recoverable
   */
  isRecoverable(error: Error): boolean;
  
  /**
   * Transform error to user-friendly message
   */
  toUserMessage(error: Error): string;
  
  /**
   * Transform error to technical message
   */
  toTechnicalMessage(error: Error): string;
}

export interface ErrorClassification {
  severity: ErrorSeverity;
  category: ErrorCategory;
  isRecoverable: boolean;
  suggestedActions: string[];
}

export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';

export type ErrorCategory = 'validation' | 'authentication' | 'authorization' | 'network' | 'system' | 'business';

export type ErrorType = 'network' | 'validation' | 'authentication' | 'system' | 'business' | 'timeout';

export interface ErrorContext {
  module?: string;
  component?: string;
  action?: string;
  userId?: string;
  requestId?: string;
  [key: string]: any;
}
```

#### **Network Contracts**
**src/network/IApiClient.ts**:
```typescript
/**
 * Core API client interface for all QuietSpace modules
 */
export interface IApiClient {
  /**
   * Perform GET request
   */
  get<T>(url: string, config?: ApiConfig): Promise<ApiResponse<T>>;
  
  /**
   * Perform POST request
   */
  post<T>(url: string, data?: any, config?: ApiConfig): Promise<ApiResponse<T>>;
  
  /**
   * Perform PUT request
   */
  put<T>(url: string, data?: any, config?: ApiConfig): Promise<ApiResponse<T>>;
  
  /**
   * Perform DELETE request
   */
  delete<T>(url: string, config?: ApiConfig): Promise<ApiResponse<T>>;
  
  /**
   * Perform PATCH request
   */
  patch<T>(url: string, data?: any, config?: ApiConfig): Promise<ApiResponse<T>>;
  
  /**
   * Set default configuration
   */
  setDefaults(config: Partial<ApiConfig>): void;
  
  /**
   * Add request interceptor
   */
  addRequestInterceptor(interceptor: RequestInterceptor): void;
  
  /**
   * Add response interceptor
   */
  addResponseInterceptor(interceptor: ResponseInterceptor): void;
}

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  config: ApiConfig;
}

export interface ApiConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  retryStrategy?: IRetryStrategy;
  validateStatus?: (status: number) => boolean;
}

export interface RequestInterceptor {
  (config: ApiConfig): ApiConfig | Promise<ApiConfig>;
}

export interface ResponseInterceptor {
  (response: ApiResponse): ApiResponse | Promise<ApiResponse>;
}
```

#### **WebSocket Contracts**
**src/websocket/IWebSocketConnection.ts**:
```typescript
/**
 * Core WebSocket connection interface for all QuietSpace modules
 */
export interface IWebSocketConnection {
  /**
   * Connect to WebSocket server
   */
  connect(): Promise<void>;
  
  /**
   * Disconnect from WebSocket server
   */
  disconnect(): Promise<void>;
  
  /**
   * Send message to server
   */
  send(message: any): Promise<void>;
  
  /**
   * Subscribe to topic/channel
   */
  subscribe(topic: string, handler: MessageHandler): () => void;
  
  /**
   * Unsubscribe from topic/channel
   */
  unsubscribe(topic: string): void;
  
  /**
   * Get current connection state
   */
  getConnectionState(): ConnectionState;
  
  /**
   * Add connection state listener
   */
  onStateChange(listener: StateChangeListener): () => void;
}

export type MessageHandler = (message: any) => void;

export type StateChangeListener = (state: ConnectionState) => void;

export type ConnectionState = 'connecting' | 'connected' | 'disconnecting' | 'disconnected' | 'reconnecting' | 'error';
```

### **2.4 Build and Publish Contracts**
**Tasks**:
- [ ] Build core-contracts package
- [ ] Add to monorepo workspace
- [ ] Update root package.json workspaces
- [ ] Test import/export functionality

---

## **Phase 3: Refactor Dependent Modules (5-7 Days)**

### **3.1 core-websocket Refactoring**
**Objective**: Replace direct dependencies with contracts

**Current Dependencies**:
- `@quiet-space/core-caching` → `ICacheProvider`
- `@quiet-space/core-logging` → `ILogger`

**Refactoring Steps**:

#### **Step 1: Update Dependencies**
**package.json changes**:
```json
{
  "dependencies": {
    "@quiet-space/core-contracts": "file:../core-contracts",
    "sockjs-client": "^1.6.1",
    "stompjs": "^2.3.3"
    // Remove: "@quiet-space/core-caching", "@quiet-space/core-logging"
  }
}
```

#### **Step 2: Update Service Implementation**
**Before**:
```typescript
import { CacheFactory } from '@quiet-space/core-caching';
import { LoggerFactory } from '@quiet-space/core-logging';

export class WebSocketService {
  private cache = CacheFactory.createCacheProvider();
  private logger = LoggerFactory.createLogger('WebSocket');
}
```

**After**:
```typescript
import { ICacheProvider, ILogger } from '@quiet-space/core-contracts';

export class WebSocketService {
  constructor(
    private cache: ICacheProvider,
    private logger: ILogger
  ) {}
}
```

#### **Step 3: Update Factory Methods**
**Before**:
```typescript
export const WebSocketFactory = {
  createWebSocketService(config: WebSocketConfig) {
    return new WebSocketService(config);
  }
};
```

**After**:
```typescript
export const WebSocketFactory = {
  createWebSocketService(
    config: WebSocketConfig,
    cache: ICacheProvider,
    logger: ILogger
  ) {
    return new WebSocketService(config, cache, logger);
  }
};
```

### **3.2 core-network Refactoring**
**Objective**: Replace direct dependencies with contracts

**Current Dependencies**:
- `@quiet-space/core-error` → `IErrorHandler`

**Refactoring Steps**:

#### **Step 1: Update Dependencies**
**package.json changes**:
```json
{
  "dependencies": {
    "axios": "^1.13.5",
    "@quiet-space/core-contracts": "file:../core-contracts",
    "@quiet-space/core-dependency-injection": "file:../core-dependency-injection"
    // Remove: "@quiet-space/core-error"
  }
}
```

#### **Step 2: Update HTTP Client Implementation**
**Before**:
```typescript
import { ErrorFactory } from '@quiet-space/core-error';

export class HttpClient {
  private errorHandler = ErrorFactory;
}
```

**After**:
```typescript
import { IErrorHandler } from '@quiet-space/core-contracts';

export class HttpClient {
  constructor(private errorHandler: IErrorHandler) {}
}
```

#### **Step 3: Update Factory Methods**
**Before**:
```typescript
export const ApiClientFactory = {
  createApiClient(config: ApiConfig) {
    return new HttpClient(config);
  }
};
```

**After**:
```typescript
export const ApiClientFactory = {
  createApiClient(
    config: ApiConfig,
    errorHandler: IErrorHandler
  ) {
    return new HttpClient(config, errorHandler);
  }
};
```

### **3.3 core-data-service Enhancement**
**Objective**: Add contract-based dependencies for future extensibility

**Current State**: No direct dependencies (good isolation)

**Enhancement Steps**:

#### **Step 1: Add Contract Dependencies**
**package.json changes**:
```json
{
  "dependencies": {
    "@quiet-space/core-contracts": "file:../core-contracts"
  }
}
```

#### **Step 2: Update Repository Implementation**
```typescript
import { ICacheProvider, IWebSocketConnection } from '@quiet-space/core-contracts';

export class RepositoryBase<T> {
  constructor(
    private cache: ICacheProvider,
    private websocket: IWebSocketConnection
  ) {}
}
```

### **3.4 core-authentication Enhancement**
**Objective**: Add contract-based dependencies for logging and error handling

**Enhancement Steps**:

#### **Step 1: Add Contract Dependencies**
**package.json changes**:
```json
{
  "dependencies": {
    "zod": "^4.3.6",
    "zod-validation-error": "^5.0.0",
    "@quiet-space/core-contracts": "file:../core-contracts"
  }
}
```

#### **Step 2: Update Auth Service**
```typescript
import { ILogger, IErrorHandler } from '@quiet-space/core-contracts';

export class AuthenticationService {
  constructor(
    private logger: ILogger,
    private errorHandler: IErrorHandler
  ) {}
}
```

### **3.5 Provider Module Updates**
**Objective**: Implement contracts in provider modules

#### **core-logging Implementation**
```typescript
import { ILogger, ILoggingFactory } from '@quiet-space/core-contracts';

export class ConsoleLogger implements ILogger {
  // Implementation details...
}

export class LoggingFactory implements ILoggingFactory {
  createLogger(context: string): ILogger {
    return new ConsoleLogger(context);
  }
}
```

#### **core-caching Implementation**
```typescript
import { ICacheProvider } from '@quiet-space/core-contracts';

export class MemoryCacheProvider implements ICacheProvider {
  // Implementation details...
}
```

#### **core-error Implementation**
```typescript
import { IErrorHandler } from '@quiet-space/core-contracts';

export class ErrorHandler implements IErrorHandler {
  // Implementation details...
}
```

---

## **Phase 4: Update DI Container and Wiring (3-4 Days)**

### **4.1 Enhance DI Container**
**Objective**: Support contract-based bindings

**Updates to core-dependency-injection**:

#### **Add Contract Support**
```typescript
import { ILogger, ICacheProvider, IErrorHandler } from '@quiet-space/core-contracts';

// Contract symbols for type-safe injection
export const INJECTABLES = {
  LOGGER: Symbol('ILogger'),
  CACHE_PROVIDER: Symbol('ICacheProvider'),
  ERROR_HANDLER: Symbol('IErrorHandler'),
  WEBSOCKET_CONNECTION: Symbol('IWebSocketConnection'),
  API_CLIENT: Symbol('IApiClient')
} as const;

// Enhanced container with contract support
export class Container {
  bindContract<T>(symbol: symbol): ContractBinding<T> {
    return new ContractBinding<T>(this, symbol);
  }
}

export class ContractBinding<T> {
  constructor(
    private container: Container,
    private symbol: symbol
  ) {}
  
  to(implementation: new (...args: any[]) => T): void {
    this.container.bind(this.symbol).to(implementation);
  }
  
  toInstance(instance: T): void {
    this.container.bind(this.symbol).toConstantValue(instance);
  }
}
```

### **4.2 Application-Level Composition**
**Objective**: Set up DI container with contract bindings

**Create Application Composition**:
```typescript
// packages/main-app/src/core/composition-root.ts
import { Container, INJECTABLES } from '@quiet-space/core-dependency-injection';
import { ILogger, ICacheProvider, IErrorHandler } from '@quiet-space/core-contracts';
import { ConsoleLogger, LoggingFactory } from '@quiet-space/core-logging';
import { MemoryCacheProvider } from '@quiet-space/core-caching';
import { ErrorHandler } from '@quiet-space/core-error';

export class CompositionRoot {
  private container = new Container();

  compose(): Container {
    // Bind contracts to implementations
    this.container.bindContract(INJECTABLES.LOGGER)
      .to(ConsoleLogger);
    
    this.container.bindContract(INJECTABLES.CACHE_PROVIDER)
      .to(MemoryCacheProvider);
    
    this.container.bindContract(INJECTABLES.ERROR_HANDLER)
      .to(ErrorHandler);

    // Bind factories
    this.container.bind(INJECTABLES.LOGGER)
      .toFactory(() => new LoggingFactory().createLogger('App'));

    return this.container;
  }

  getContainer(): Container {
    return this.container;
  }
}
```

### **4.3 React Integration**
**Objective**: Provide DI container to React components

**React Context Setup**:
```typescript
// packages/main-app/src/core/di-context.tsx
import React, { createContext, useContext } from 'react';
import { Container } from '@quiet-space/core-dependency-injection';

const DIContext = createContext<Container | null>(null);

export const DIProvider: React.FC<{ container: Container }> = ({ 
  container, 
  children 
}) => (
  <DIContext.Provider value={container}>
    {children}
  </DIContext.Provider>
);

export const useContainer = (): Container => {
  const container = useContext(DIContext);
  if (!container) {
    throw new Error('useContainer must be used within DIProvider');
  }
  return container;
};

export const useService = <T>(symbol: symbol): T => {
  const container = useContainer();
  return container.get<T>(symbol);
};
```

### **4.4 Multi-Provider Support**
**Objective**: Support multiple implementations per contract

**Provider Registration**:
```typescript
// packages/main-app/src/core/provider-registry.ts
import { INJECTABLES } from '@quiet-space/core-dependency-injection';
import { ILogger } from '@quiet-space/core-contracts';
import { ConsoleLogger, CloudLogger } from '@quiet-space/core-logging';

export class ProviderRegistry {
  static registerProviders(container: Container, environment: string): void {
    // Environment-specific logger binding
    if (environment === 'production') {
      container.bindContract(INJECTABLES.LOGGER).to(CloudLogger);
    } else {
      container.bindContract(INJECTABLES.LOGGER).to(ConsoleLogger);
    }

    // Multiple logger implementations with priorities
    container.registerProvider(INJECTABLES.LOGGER, 'console', ConsoleLogger, 1);
    container.registerProvider(INJECTABLES.LOGGER, 'cloud', CloudLogger, 2);
  }
}
```

---

## **Phase 5: Testing and Validation (2-3 Days)**

### **5.1 Unit Testing with Mocks**
**Objective**: Ensure all modules work with contract mocks

**Mock Implementations**:
```typescript
// test/mocks/mock-logger.ts
import { ILogger } from '@quiet-space/core-contracts';

export class MockLogger implements ILogger {
  log(message: string, level: any, context?: any): void {
    // Mock implementation
  }
  
  // ... other methods
}

// test/mocks/mock-cache-provider.ts
import { ICacheProvider } from '@quiet-space/core-contracts';

export class MockCacheProvider implements ICacheProvider {
  async get<T>(key: string): Promise<T | null> {
    return null; // Mock implementation
  }
  
  // ... other methods
}
```

### **5.2 Integration Testing**
**Objective**: Test contract implementations with real modules

**Integration Test Example**:
```typescript
// test/integration/websocket-integration.test.ts
import { WebSocketService } from '@quiet-space/core-websocket';
import { MockLogger, MockCacheProvider } from '../mocks';
import { IWebSocketConnection } from '@quiet-space/core-contracts';

describe('WebSocket Integration', () => {
  let service: IWebSocketConnection;
  let logger: ILogger;
  let cache: ICacheProvider;

  beforeEach(() => {
    logger = new MockLogger();
    cache = new MockCacheProvider();
    service = new WebSocketService(config, cache, logger);
  });

  it('should connect with injected dependencies', async () => {
    await service.connect();
    expect(service.getConnectionState()).toBe('connected');
  });
});
```

### **5.3 Contract Compliance Testing**
**Objective**: Ensure all implementations follow contracts

**Compliance Tests**:
```typescript
// test/contracts/logger-compliance.test.ts
import { ILogger } from '@quiet-space/core-contracts';
import { ConsoleLogger } from '@quiet-space/core-logging';

describe('Logger Contract Compliance', () => {
  let logger: ILogger;

  beforeEach(() => {
    logger = new ConsoleLogger('test');
  });

  it('should implement all ILogger methods', () => {
    expect(logger.log).toBeDefined();
    expect(logger.debug).toBeDefined();
    expect(logger.info).toBeDefined();
    expect(logger.warn).toBeDefined();
    expect(logger.error).toBeDefined();
    expect(logger.critical).toBeDefined();
    expect(logger.addContext).toBeDefined();
    expect(logger.removeContext).toBeDefined();
    expect(logger.clearContext).toBeDefined();
  });

  it('should handle all log levels', () => {
    expect(() => logger.debug('test')).not.toThrow();
    expect(() => logger.info('test')).not.toThrow();
    expect(() => logger.warn('test')).not.toThrow();
    expect(() => logger.error('test')).not.toThrow();
    expect(() => logger.critical('test')).not.toThrow();
  });
});
```

---

## **Phase 6: Documentation and Migration (1-2 Days)**

### **6.1 Update Documentation**
**Tasks**:
- [ ] Update README files for all refactored modules
- [ ] Create migration guide for existing code
- [ ] Document new contract interfaces
- [ ] Update architecture documentation

### **6.2 Create Migration Guide**
**Migration Guide Structure**:
```markdown
# Migration Guide: Contract-Based Dependencies

## Overview
This guide helps migrate from direct module dependencies to contract-based dependencies.

## Breaking Changes
- Factory methods now require contract implementations
- Constructor injection is now required for services
- Direct imports of provider modules are deprecated

## Migration Steps

### Before
```typescript
import { WebSocketFactory } from '@quiet-space/core-websocket';
const service = WebSocketFactory.createWebSocketService(config);
```

### After
```typescript
import { WebSocketFactory } from '@quiet-space/core-websocket';
import { ILogger, ICacheProvider } from '@quiet-space/core-contracts';

const service = WebSocketFactory.createWebSocketService(
  config,
  logger, // ICacheProvider instance
  cache   // ILogger instance
);
```

## DI Container Setup
```typescript
import { CompositionRoot } from './core/composition-root';

const root = new CompositionRoot();
const container = root.compose();

// Use in React app
<DIProvider container={container}>
  <App />
</DIProvider>
```
```

---

## **🚀 Implementation Timeline**

| Phase | Duration | Start Date | End Date | Dependencies |
|--------|------------|-------------|-----------|---------------|
| Phase 1: Preparation | 2 days | Day 1 | Day 2 | None |
| Phase 2: Core Contracts | 3 days | Day 3 | Day 5 | Phase 1 |
| Phase 3: Module Refactoring | 7 days | Day 6 | Day 12 | Phase 2 |
| Phase 4: DI Integration | 4 days | Day 13 | Day 16 | Phase 3 |
| Phase 5: Testing | 3 days | Day 17 | Day 19 | Phase 4 |
| Phase 6: Documentation | 2 days | Day 20 | Day 21 | Phase 5 |

**Total Duration**: 21 days (3 weeks)

---

## **📊 Success Metrics**

### **Quantitative Metrics**
- [ ] Zero direct inter-module imports (except contracts)
- [ ] 100% contract compliance across all modules
- [ ] All factory methods updated to accept contracts
- [ ] DI container successfully binds all contracts
- [ ] Zero breaking changes in public APIs

### **Qualitative Metrics**
- [ ] Improved testability with mock contracts
- [ ] Enhanced modularity and provider swapping
- [ ] Better separation of concerns
- [ ] Maintained BlackBox pattern compliance
- [ ] Preserved enterprise architecture patterns

---

## **🔧 Risk Mitigation**

### **High-Risk Areas**
1. **Breaking Changes**: Factory method signatures
   - **Mitigation**: Overload methods during transition
   - **Rollback Plan**: Keep old methods marked as deprecated

2. **Circular Dependencies**: New contract dependencies
   - **Mitigation**: Dependency graph analysis
   - **Detection**: Automated dependency checking

3. **Performance Overhead**: Additional abstraction layer
   - **Mitigation**: Benchmark before/after
   - **Optimization**: Lazy loading where possible

### **Rollback Strategy**
- Keep original implementations in separate branch
- Feature flags for new/old implementations
- Gradual rollout with monitoring

---

## **📋 Implementation Checklist**

### **Phase 1 Checklist**
- [ ] Dependency analysis complete
- [ ] Dependency graph generated
- [ ] BlackBox compliance audit complete
- [ ] ESLint rules configured
- [ ] CI/CD pipeline updated

### **Phase 2 Checklist**
- [ ] core-contracts package created
- [ ] All contract interfaces defined
- [ ] Package builds successfully
- [ ] Added to monorepo workspace
- [ ] Export/import functionality tested

### **Phase 3 Checklist**
- [ ] core-websocket refactored
- [ ] core-network refactored
- [ ] core-data-service enhanced
- [ ] core-authentication enhanced
- [ ] All provider modules implement contracts
- [ ] Factory methods updated

### **Phase 4 Checklist**
- [ ] DI container enhanced for contracts
- [ ] Application composition root created
- [ ] React integration implemented
- [ ] Multi-provider support added
- [ ] Environment-specific bindings configured

### **Phase 5 Checklist**
- [ ] Unit tests written for all refactored modules
- [ ] Integration tests passing
- [ ] Contract compliance tests passing
- [ ] Performance benchmarks completed
- [ ] Mock implementations verified

### **Phase 6 Checklist**
- [ ] All README files updated
- [ ] Migration guide created
- [ ] API documentation updated
- [ ] Architecture documentation updated
- [ ] Examples provided

---

## **🎯 Expected Benefits**

### **Immediate Benefits**
- **Loose Coupling**: Modules depend on abstractions, not implementations
- **Enhanced Testability**: Easy mocking with contract interfaces
- **Provider Swapping**: Runtime switching of implementations
- **Better Separation**: Clear boundaries between modules

### **Long-term Benefits**
- **Microservices Ready**: Easy extraction to separate services
- **Multi-tenant Support**: Different implementations per tenant
- **Performance Optimization**: Specialized implementations per environment
- **Easier Maintenance**: Changes isolated to specific implementations

---

## **🔄 Post-Implementation Evolution**

### **Phase 7: Advanced Features (Future)**
- **Dynamic Contract Loading**: Runtime contract discovery
- **Contract Versioning**: Support multiple contract versions
- **Performance Monitoring**: Contract implementation metrics
- **Auto-binding**: Convention-based DI container binding

### **Phase 8: Microservices Migration (Future)**
- **Service Extraction**: Move modules to separate services
- **Contract APIs**: Expose contracts as external APIs
- **Service Mesh**: Advanced service communication
- **Distributed Tracing**: Cross-service request tracking

---

This implementation plan provides a comprehensive roadmap for abstracting inter-module dependencies while preserving QuietSpace's enterprise architecture patterns and BlackBox design principles. The phased approach ensures minimal disruption while delivering significant improvements in modularity, testability, and maintainability.
