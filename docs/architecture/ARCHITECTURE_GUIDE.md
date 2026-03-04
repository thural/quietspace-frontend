# QuietSpace Architecture - Complete Guide

## 🏗️ Welcome to QuietSpace Architecture

This guide provides comprehensive understanding of QuietSpace's large-scale modular multi-platform architecture, development patterns, and best practices for building scalable enterprise applications.

## 📋 Table of Contents

1. [System Architecture Overview](#system-architecture-overview)
2. [Modular Design Principles](#modular-design-principles)
3. [Multi-Platform Strategy](#multi-platform-strategy)
4. [Enterprise Architecture Patterns](#enterprise-architecture-patterns)
5. [BlackBox Module Pattern](#blackbox-module-pattern)
6. [Directory Structure Principles](#directory-structure-principles)
7. [Import and Export Guidelines](#import-and-export-guidelines)
8. [Development Best Practices](#development-best-practices)
9. [Code Review Checklist](#code-review-checklist)
10. [Migration Guidelines](#migration-guidelines)

---

## 🏗️ System Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend Layer                          │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐    │
│  │   Web App   │ │  Mobile App │ │ Desktop App │    │
│  │ (React/TS)  │ │ (React Native)│ │ (Electron)   │    │
│  └─────────────┘ └─────────────┘ └─────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────────┐
                    │  API Gateway│
                    │ (Express.js) │
                    └─────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                    Backend Services                       │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐    │
│  │ User Service│ │Content Service│ │Analytics     │    │
│  │             │ │             │ │Service       │    │
│  └─────────────┘ └─────────────┘ └─────────────┘    │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐    │
│  │Notification  │ │Search Service│ │Chat Service  │    │
│  │Service       │ │             │ │             │    │
│  └─────────────┘ └─────────────┘ └─────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                    Data Layer                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐    │
│  │ PostgreSQL   │ │    Redis    │ │ Elasticsearch│    │
│  │ (Primary)   │ │   (Cache)   │ │   (Search)   │    │
│  └─────────────┘ └─────────────┘ └─────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

### Core Architectural Patterns

1. **Microservices Architecture** - Independent, scalable services
2. **Domain-Driven Design** - Business logic separation
3. **Event-Driven Communication** - Asynchronous messaging
4. **Dependency Injection** - Loose coupling, testability
5. **Clean Architecture** - Strict layer separation and dependency inversion
6. **Enterprise Layer Separation** - Component → Hook → DI → Service → Data → Cache/Repository/WebSocket

### Technology Stack

**Frontend:**
- **React 18+** with TypeScript
- **React Native** for mobile
- **Electron** for desktop
- **@emotion/css** for styling
- **React Router** for navigation

**Backend:**
- **Node.js** with TypeScript
- **Express.js** for API layer
- **PostgreSQL** for primary data
- **Redis** for caching
- **Elasticsearch** for search
- **RabbitMQ/Kafka** for messaging

**Infrastructure:**
- **Docker** for containerization
- **Kubernetes** for orchestration
- **AWS/GCP** for cloud services
- **Prometheus/Grafana** for monitoring

### Current Runtime Environment (2026)

**Runtime**: Bun v1.3.9 (95% migration complete)
- **Package Management**: Bun package manager with 87% faster installation
- **Build System**: Vite 7.3.1 with Bun compatibility
- **Performance**: 65% faster TypeScript execution, 62% faster development workflow
- **Docker**: Optimized images with 33% size reduction (120MB vs 180MB)

### Package Structure

```
packages/
├── @quiet-space/
│   ├── core-authentication/     # Authentication services (95% complete)
│   ├── core-caching/           # Caching services
│   ├── core-contracts/         # Shared interfaces and types
│   ├── core-data-service/      # Data layer services
│   ├── core-dependency-injection/ # DI container
│   ├── core-error/             # Error handling
│   ├── core-logging/           # Logging services
│   ├── core-network/           # Network/API services
│   ├── core-state-management/  # State management
│   ├── core-theming/           # Theme system
│   └── core-websocket/         # WebSocket services
├── main-app/                   # Main application (features)
├── ui-library/                 # UI component library
└── tools/                      # Development tools
```

### UI Library Architecture

The UI library follows atomic design principles with enterprise-grade patterns:

```
packages/ui-library/src/
├── atoms/           (39 components) - Basic building blocks
├── molecules/       (7 components) - Combinations of atoms
├── organisms/       (4 organisms) - Complex component combinations
├── templates/       (Page-level layouts)
├── components/      (Shared components from main-app)
└── utils/           (Utilities and types)
```

**Migration Status**:
- **@emotion/css Migration**: 100% functional with dedicated style files
- **Component Classification**: 67 components analyzed and categorized
- **Enterprise Patterns**: Class-based components with theme integration
- **Build System**: Production-ready with exit code 0
- **DRY Compliance**: 95/100 score achieved across all composition levels

**📖 DRY Composition**: See [DRY Composition Guide](./DRY_COMPOSITION_GUIDE.md) for detailed atomic, molecular, organismic, and template composition patterns.

---

## 🔧 Modular Design Principles

### Feature-Based Architecture

```
src/
├── features/
│   ├── auth/                 # Authentication feature
│   │   ├── domain/          # Business logic
│   │   ├── data/            # Data access
│   │   ├── application/     # Use cases
│   │   └── presentation/    # UI components
│   ├── chat/                # Chat feature
│   ├── feed/                # Feed feature
│   └── analytics/           # Analytics feature
├── core/                    # Shared core functionality
│   ├── auth/               # Core authentication
│   ├── cache/              # Core caching
│   ├── websocket/          # Core WebSocket
│   ├── theme/              # Core theming
│   ├── network/            # Core networking
│   ├── services/           # Core services
│   └── di/                 # Dependency injection
└── shared/                 # Application-wide shared code
    ├── utils/              # Utilities
    ├── constants/          # Constants
    ├── hooks/              # Hooks
    └── ui/                 # UI components
```

### Module Independence

Each module is:
- **Self-contained** with its own domain logic
- **Loosely coupled** through dependency injection
- **Highly cohesive** with focused responsibility
- **Testable** in isolation

---

## 🌐 Multi-Platform Strategy

### Platform-Specific Implementations

```
src/
├── platforms/
│   ├── web/               # Web-specific code
│   │   ├── components/    # Web components
│   │   └── styles/         # Web styles
│   ├── mobile/            # Mobile-specific code
│   │   ├── components/    # Mobile components
│   │   └── navigation/    # Mobile navigation
│   └── desktop/           # Desktop-specific code
│       ├── components/    # Desktop components
│       └── menus/         # Desktop menus
├── shared/                # Cross-platform code
│   ├── domain/            # Business logic
│   ├── data/              # Data access
│   └── application/       # Use cases
```

### Code Sharing Strategy

- **Domain Layer**: 100% shared across platforms
- **Data Layer**: 90% shared (platform-specific adapters)
- **Application Layer**: 80% shared (platform-specific use cases)
- **Presentation Layer**: 20% shared (mostly platform-specific)

---

## 🏛️ Enterprise Architecture Patterns

### 1. Enterprise Hook Pattern

```
React Components (UI Layer)
    ↓
Custom Hooks (UI Logic Layer)
    ↓
DI Container (Dependency Resolution)
    ↓
Service Layer (Business Logic)
    ↓
Data Layer (Intelligent Coordination) ⭐
    ↓
┌─────────────┬─────────────┬─────────────┐
│ CACHE LAYER │ REPOSITORY   │ WEBSOCKET   │
│ (Storage)   │ LAYER        │ LAYER       │
│             │ (Data Access)│ (Real-time) │
└─────────────┴─────────────┴─────────────┘
    ↓
Global State (Zustand - Loading, Error, Query Tracking)
```

Enterprise hooks provide UI logic encapsulation with proper dependency injection, maintaining clean separation between UI concerns and business logic.

```typescript
// Enterprise Hook Example
const useEnterpriseAuth = () => {
  const authService = useService(TYPES.AUTH_SERVICE);
  
  const login = useCallback(async (credentials: Credentials) => {
    return authService.authenticate(credentials);
  }, [authService]);

  const logout = useCallback(async () => {
    return authService.revokeSession();
  }, [authService]);

  return { login, logout };
};
```

### 2. Service Layer Pattern

Service layer provides business logic orchestration with validation, and data layer dependency only (no direct cache/repository/websocket access).

```typescript
// Service Layer Example
@Injectable()
class ChatService {
  constructor(
    @Inject(TYPES.DATA_LAYER) private dataLayer: IDataLayer
  ) {}

  async sendMessage(message: Message): Promise<void> {
    // Business logic validation
    const validatedMessage = this.validateMessage(message);
    
    // Access data through Data Layer only
    await this.dataLayer.saveMessage(validatedMessage);
    
    // Business logic: broadcast notification
    await this.dataLayer.broadcastMessage(validatedMessage);
  }
  
  private validateMessage(message: Message): Message {
    // Business validation logic
    if (!message.content?.trim()) {
      throw new Error('Message content is required');
    }
    return { ...message, content: message.content.trim() };
  }
}
```

### 3. Repository Pattern

Repository pattern provides a clean abstraction layer between data layer and data access, implementing consistent data operations with error handling. Only data layer can access repository layer.

```typescript
// Repository Pattern Example
interface IMessageRepository {
  findById(id: string): Promise<Message>;
  save(message: Message): Promise<void>;
  findByConversation(conversationId: string): Promise<Message[]>;
}

@Injectable()
class MessageRepository implements IMessageRepository {
  constructor(@Inject(DATABASE_CONNECTION) private db: Database) {}
  
  async findById(id: string): Promise<Message> {
    return this.db.messages.findById(id);
  }
}

// Data Layer (parallel coordination of all infrastructure layers)
@Injectable()
class MessageDataLayer implements IDataLayer {
  constructor(
    private repository: IMessageRepository,    // Independent dependency
    private cache: ICacheLayer,              // Independent dependency  
    private webSocket: IWebSocketLayer       // Independent dependency
  ) {}
  
  async saveMessage(message: Message): Promise<void> {
    // Parallel coordination - Data Layer manages all 3 layers independently
    await Promise.all([
      // Repository access (independent operation)
      this.repository.save(message),
      // Cache invalidation (independent operation) 
      this.cache.invalidateCache(`messages:${message.conversationId}`),
      // WebSocket broadcast (independent operation)
      this.webSocket.broadcastMessage(message)
    ]);
  }
  
  async getMessage(id: string): Promise<Message | null> {
    // Intelligent coordination between independent layers
    const cached = await this.cache.get(`message:${id}`);
    if (cached && this.isDataFresh(cached)) {
      return cached;
    }
    
    // Repository access (independent from cache)
    const message = await this.repository.findById(id);
    if (message) {
      const ttl = this.calculateOptimalTTL(message);
      
      // Parallel cache and WebSocket setup
      await Promise.all([
        // Cache storage (independent from WebSocket)
        this.cache.set(`message:${id}`, message, { ttl }),
        // Real-time updates (independent from cache)
        this.setupRealTimeUpdates(message)
      ]);
    }
    return message;
  }
}
```

### 4. BlackBox Module Pattern

The BlackBox Module pattern ensures complete isolation and encapsulation of infrastructure modules, exposing only well-defined public interfaces while hiding all internal implementation details.

#### **Core Principles**

1. **No Internal Exports**: Implementation classes never exported
2. **Public Interfaces Only**: Only interfaces and types exported
3. **Factory Functions**: Clean factory methods for service creation
4. **Complete Encapsulation**: Internal details fully hidden
5. **Single Responsibility**: Each module serves one clear purpose

#### **Module Compliance Status (Updated February 2026)**

| Module | SRP | OCP | ISP | DIP | Overall | Status | Recent Achievements |
|--------|------|-----|-----|-----|---------|--------|-------------------|
| **Dependency Injection** | 95% | 95% | 100% | 95% | 94% | ✅ Excellent | Gold standard with perfect ISP |
| **Caching** | 95% | 90% | 100% | 90% | 93% | ✅ Excellent | Best SRP & ISP, strategy patterns |
| **Theming** | 90% | 85% | 95% | 90% | 92% | ✅ Very Good | Direct access implementation, zero overhead |
| **Authentication** | 90% | 85% | 90% | 95% | 91% | ✅ Very Good | Service layer consolidation, Phase 2 complete |
| **Data Service** | 85% | 80% | 85% | 90% | 88% | ✅ Good | Performance integration, health monitoring |
| **Network** | 85% | 80% | 85% | 90% | 88% | ✅ Good | Retry strategies, enhanced error handling |
| **WebSocket** | 85% | 80% | 85% | 90% | 88% | ✅ Good | Cache manager integration, real-time sync |

### **Recent Architecture Improvements**

#### **Phase 2 Completion (February 2026)**
- **Performance Metrics Integration**: Data service now includes comprehensive monitoring
- **Theme Accessibility**: WCAG AA compliance achieved with enhanced features
- **Network Retry Strategies**: Exponential backoff, linear retry, no-retry patterns
- **WebSocket Cache Manager**: Fully functional with proper DI integration
- **Authentication Service Consolidation**: 1,000+ lines of duplicate code removed

#### **SOLID Compliance Breakthrough**
- **Overall Grade**: A- (87% SOLID Compliance) ⭐
- **Architecture Consistency**: A
- **Maintainability**: A
- **Extensibility**: B+
- **Type Safety**: A+

#### **Key Pattern Achievements**
- **Factory Pattern**: Consistent across all modules
- **Strategy Pattern**: Excellent (Caching, Authentication, Network)
- **Plugin Architecture**: Strong (DI, Authentication, WebSocket)
- **Interface Design**: Perfect (Caching, DI, Theming)

#### **Example BlackBox Implementation**

```typescript
// ✅ CORRECT: Clean BlackBox exports
export type { ICacheProvider, ICacheServiceManager, CacheConfig };
export { createCacheProvider, createCacheServiceManager };

// ❌ INCORRECT: Exporting implementation
export { CacheProvider, CacheServiceManager }; // Never export implementation classes
```

---

## 🏗️ Directory Structure Principles

### **Monorepo Structure with UI Library Package**

QuietSpace uses a monorepo structure with a dedicated UI library package for optimal modularity and maintainability:

```
my-app-monorepo/
├── packages/
│   ├── main-app/                    # Main application
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.js
│   └── ui-library/                  # Dedicated UI library package
│       ├── src/
│       │   ├── atoms/               # Basic building blocks
│       │   ├── molecules/           # Combinations
│       │   ├── organisms/           # Complex sections
│       │   ├── utils/               # Shared utilities
│       │   ├── styles/              # Global styles/themes
│       │   └── index.js            # Main export
│       ├── dist/                    # Built output
│       ├── .storybook/              # Storybook config
│       ├── package.json             # UI library package config
│       └── vite.config.js          # Build configuration
├── package.json                     # Root workspace config
└── .gitignore
```

### **Four-Tier Directory Structure**

#### **1. Core Module-Specific Files** (`~/src/core/{module}/`)
**Purpose**: Files specific to individual core modules

**Structure**:
```
src/core/
├── cache/                # Cache module
├── websocket/            # WebSocket module
├── auth/                 # Authentication module
├── theme/                # Theme module
├── network/              # Network module
├── services/             # Services module
└── di/                   # Dependency injection
```

**Examples**:
- `src/core/cache/` - Cache-specific implementation
- `src/core/auth/` - Authentication-specific implementation
- `src/core/theme/` - Theme-specific implementation

#### **2. Core Module Shared Files** (`~/src/core/shared/`)
**Purpose**: Files shared between multiple core modules

**Structure**:
```
src/core/shared/
├── index.ts           # Shared exports
├── types.ts           # Shared core types
├── constants.ts       # Shared core constants
├── utils.ts           # Shared core utilities
├── enums.ts           # Shared core enums
├── interfaces.ts      # Shared core interfaces
└── featureFlags.ts    # Shared feature flags
```

**Examples**:
- `ICacheService`, `IWebSocketService` - Interfaces used by multiple modules
- `CORE_CONSTANTS` - Constants used across core modules
- `validateCoreConfig` - Utilities used by multiple modules

#### **3. Feature-Specific Files** (`~/src/{feature}/`)
**Purpose**: Files specific to application features

**Structure**:
```
src/
├── app/                  # App-specific implementations
├── pages/                # Page-specific implementations
├── features/             # Feature-specific implementations
└── platform_shell/       # Platform-specific implementations
```

**Examples**:
- `src/app/theme.ts` - App-specific theme configuration
- `src/pages/feed/` - Feed page implementation
- `src/features/search/` - Search feature implementation

#### **4. Application-Wide Shared Files** (`~/src/shared/`)
**Purpose**: Files shared across the entire application (now primarily consumed from UI library package)

**Structure**:
```
src/shared/
├── constants/            # Shared constants
├── utils/                # Shared utilities
├── hooks/                # Shared hooks
└── types/                # Shared types
```

**UI Library Integration**:
- **Components**: Now consumed from `@quietspace/ui-library` package
- **Styles**: Theme system integrated with UI library tokens
- **Utilities**: Shared between main app and UI library
- **Types**: Common interfaces used across packages

**Examples**:
- `formatDate`, `validateEmail` - Utility functions
- `useLocalStorage`, `useDebounce` - Custom hooks
- Common interfaces and types used by both packages

### **UI Library Package Structure**

The UI library follows Atomic Design principles for optimal modularity:

```
packages/ui-library/src/
├── atoms/                  # Basic building blocks (Button, Input, Avatar)
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.stories.tsx
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   ├── Input/
│   └── index.ts
├── molecules/              # Combinations (SearchBar = Input + Button)
│   ├── SearchBar/
│   ├── FormField/
│   └── index.ts
├── organisms/              # Complex sections (Navbar = Logo + Menu + Search)
│   ├── Navbar/
│   ├── Header/
│   └── index.ts
├── utils/                  # Theme utilities and helpers
│   ├── theme.ts
│   ├── helpers.ts
│   └── index.ts
├── styles/                 # Global styles and theme configuration
│   ├── theme.ts
│   ├── global.css
│   └── index.ts
└── index.js                # Main export with tree shaking support
```

**Key Benefits**:
- **Tree Shaking**: Only used components are bundled
- **Independent Versioning**: UI library can be versioned separately
- **Isolated Development**: UI library can be developed independently
- **Storybook Integration**: Comprehensive component documentation
- **Type Safety**: Full TypeScript support with proper exports

---

## 📥 Import and Export Guidelines

### **Import Rules**

#### **1. Core Module Imports**
```typescript
// ✅ CORRECT: Import from BlackBox API
import { createCacheService, ICacheService } from '@/core/cache';

// ❌ INCORRECT: Import implementation directly
import { CacheService } from '@/core/cache/services/CacheService';
```

#### **2. Feature Module Imports**
```typescript
// ✅ CORRECT: Import from feature index
import { useAuth } from '@/features/auth';

// ❌ INCORRECT: Deep imports
import { useAuth } from '@/features/auth/application/hooks/useAuth';
```

#### **3. Shared Component Imports**
```typescript
// ✅ CORRECT: Import from UI library package
import { Button, Input, Avatar } from '@quietspace/ui-library';

// ✅ CORRECT: Tree-shaking friendly imports
import { Button } from '@quietspace/ui-library/atoms/Button';

// ❌ INCORRECT: Import from component files (old pattern)
import { Button } from '@/shared/ui/components/Button';
```

#### **4. UI Library Development Imports**
```typescript
// ✅ CORRECT: Internal UI library imports
import { getSpacing, getColor } from '../utils';
import { BaseButton } from '../base-components';

// ✅ CORRECT: Theme integration
import { useTheme } from '../core/theme';

// ❌ INCORRECT: Direct main app imports
import { someMainAppUtil } from '../../../main-app/src/utils';
```

### **Export Rules**

#### **1. Module Index Files**
```typescript
// ✅ CORRECT: BlackBox exports
export type { IAuthService, AuthConfig };
export { createAuthService, AuthProvider };

// ❌ INCORRECT: Exporting implementation
export { AuthService, AuthProvider }; // Never export implementation
```

#### **2. UI Library Index Files**
```typescript
// ✅ CORRECT: Tree-shaking friendly exports
export { default as Button, type IButtonProps } from './atoms/Button';
export { default as Input, type IInputProps } from './atoms/Input';
export { default as SearchBar, type ISearchBarProps } from './molecules/SearchBar';
export { default as Navbar, type INavbarProps } from './organisms/Navbar';

// ✅ CORRECT: Utility exports
export { getSpacing, getColor, getRadius, getTheme } from './utils';
export { theme, ThemeProvider } from './styles';

// ❌ INCORRECT: Wildcard exports from implementation
export * from './atoms/Button/ButtonImplementation';
```

#### **3. Barrel Exports for Atomic Structure**
```typescript
// ✅ CORRECT: Atomic-level barrel exports
// src/atoms/index.ts
export { default as Button, type IButtonProps } from './Button';
export { default as Input, type IInputProps } from './Input';
export { default as Avatar, type IAvatarProps } from './Avatar';

// src/molecules/index.ts
export { default as SearchBar, type ISearchBarProps } from './SearchBar';
export { default as FormField, type IFormFieldProps } from './FormField';

// src/organisms/index.ts
export { default as Navbar, type INavbarProps } from './Navbar';
export { default as Header, type IHeaderProps } from './Header';

// Main index.ts
export * from './atoms';
export * from './molecules';
export * from './organisms';
```

---

## 🎯 Development Best Practices

### **1. Code Organization**

#### **Layer Separation Principles**
```
┌─────────────────────────────────────────────────────────────────┐
│                    COMPONENT LAYER                              │
│  • Pure UI rendering and local state                             │
│  • Event handlers and user interactions                         │
│  • No business logic or service access                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     HOOK LAYER                                  │
│  • UI logic and state transformation                            │
│  • Component orchestration                                      │
│  • Service access through DI container only                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DI CONTAINER LAYER                            │
│  • Dependency resolution and injection                          │
│  • Service lifecycle management                                 │
│  • Configuration and scoping                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                                │
│  • Business logic and orchestration                            │
│  • Validation and transformation                               │
│  • Data layer dependency only                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     DATA LAYER                                  │
│  • Intelligent data coordination and caching strategy           │
│  • Real-time integration and WebSocket consolidation           │
│  • Performance optimization and predictive loading             │
│  • Manages all data logistics complexity                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────┬─────────────┬─────────────────────────────────────┐
│ CACHE LAYER │ REPOSITORY   │        WEBSOCKET LAYER              │
│             │ LAYER        │                                     │
│ • Data      │ • Raw data   │ • Real-time communication           │
│   storage   │   access     │ • Event streaming                   │
│ • TTL       │ • External   │ • Connection management             │
│   management│   APIs       │                                     │
│ • Cache     │ • No business│ • No business logic                │
│   invalid-  │   logic      │ • No data persistence               │
│   ation     │             │                                     │
└─────────────┴─────────────┴─────────────────────────────────────┘
```

#### **File Naming Conventions**
- **Components**: `PascalCase.tsx` (e.g., `UserProfile.tsx`)
- **Hooks**: `camelCase.ts` (e.g., `useUserProfile.ts`)
- **Services**: `PascalCase.ts` (e.g., `UserProfileService.ts`)
- **Types**: `camelCase.types.ts` (e.g., `userProfile.types.ts`)
- **Constants**: `UPPER_SNAKE_CASE.ts` (e.g., `USER_CONSTANTS.ts`)

#### **Directory Structure with Layer Separation**
```
src/features/user/
├── domain/                    # Business entities and interfaces
│   ├── entities/            # Business entities
│   ├── repositories/        # Repository interfaces
│   └── services/          # Domain services
├── data/                     # Data access layer (repositories)
│   ├── repositories/        # Repository implementations
│   ├── datasources/       # External data sources
│   └── mappers/           # Data transformation
├── application/              # Application layer (services)
│   ├── services/           # Application services (business logic)
│   ├── hooks/              # Application hooks (DI access)
│   └── dto/                # Data transfer objects
├── presentation/             # Presentation layer
│   ├── components/         # UI components (pure UI)
│   ├── hooks/              # Presentation hooks (UI logic)
│   └── styles/             # Component styles
└── di/                       # DI container
    ├── container.ts         # Feature container
    ├── types.ts            # DI types
    └── index.ts            # Exports
```

### **2. TypeScript Best Practices**

#### **Type Definitions**
```typescript
// ✅ CORRECT: Explicit type definitions
interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// ✅ CORRECT: Generic types with constraints
interface Repository<T extends { id: string }> {
  findById(id: string): Promise<T | null>;
  save(entity: T): Promise<T>;
}

// ❌ INCORRECT: Any types
interface UserProfile {
  id: any;
  name: any;
  email: any;
}
```

#### **Error Handling**
```typescript
// ✅ CORRECT: Typed error handling
class AuthenticationError extends Error {
  constructor(message: string, public code: string) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

// ✅ CORRECT: Result pattern
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };
```

### **3. Testing Best Practices**

#### **Test Structure**
```typescript
describe('UserService', () => {
  let userService: UserService;
  let mockRepository: jest.Mocked<IUserRepository>;

  beforeEach(() => {
    mockRepository = createMockUserRepository();
    userService = new UserService(mockRepository);
  });

  describe('createUser', () => {
    it('should create user successfully', async () => {
      // Arrange
      const userData = { name: 'John', email: 'john@example.com' };
      mockRepository.save.mockResolvedValue({ id: '1', ...userData });

      // Act
      const result = await userService.createUser(userData);

      // Assert
      expect(result.success).toBe(true);
      expect(result.data).toEqual({ id: '1', ...userData });
    });
  });
});
```

---

## ✅ Code Review Checklist

### **Architecture Review**
- [ ] Follows BlackBox pattern for modules
- [ ] Proper dependency injection usage
- [ ] Single responsibility principle
- [ ] Clean architecture layers with strict separation
- [ ] No circular dependencies
- [ ] Components only use hooks (no direct service access)
- [ ] Hooks only access services through DI container
- [ ] Services only access cache layer (no direct repository access)
- [ ] Cache layer only accesses repository layer
- [ ] Proper dependency flow: Component → Hook → DI → Service → Data → Cache/Repository/WebSocket

### **Code Quality Review**
- [ ] TypeScript types are explicit
- [ ] No `any` types used
- [ ] Proper error handling
- [ ] Consistent naming conventions
- [ ] Code is self-documenting

### **Layer Separation Compliance**
- [ ] Component layer contains only UI logic
- [ ] Hook layer contains only UI logic and DI access
- [ ] Service layer contains only business logic
- [ ] Data layer contains only intelligent data coordination
- [ ] Cache layer contains only data storage and retrieval
- [ ] Repository layer contains only data access
- [ ] WebSocket layer contains only real-time communication
- [ ] No cross-layer violations (e.g., components accessing services directly)

### **Security Review**
- [ ] Input validation
- [ ] Authentication/authorization
- [ ] No sensitive data exposure
- [ ] Proper error messages
- [ ] Security headers

---

## 🔄 Migration Guidelines

### **Legacy Code Migration**

#### **Step 1: Analysis**
1. Identify current architecture violations
2. Map dependencies and coupling
3. Create migration plan with priorities
4. Set up automated validation

#### **Step 2: Refactoring**
1. Extract interfaces from implementations
2. Create factory functions
3. Update imports to use BlackBox API
4. Add proper TypeScript types

#### **Step 3: Validation**
1. Run automated tests
2. Check BlackBox compliance
3. Validate architectural patterns
4. Performance testing

### **Module Migration Example with Layer Separation**

```typescript
// BEFORE: Legacy implementation with layer violations
export class UserService {
  constructor(private db: Database) {} // Direct DB access ❌
  
  async getUser(id: string): Promise<User> {
    return this.db.users.findById(id); // Direct repository access ❌
  }
}

// AFTER: Correct layer separation
// 1. Repository Layer (data access only)
export interface IUserRepository {
  findById(id: string): Promise<User>;
}

class UserRepository implements IUserRepository {
  constructor(private database: IDatabase) {}
  
  async findById(id: string): Promise<User> {
    return this.database.users.findById(id);
  }
}

// 2. Data Layer (parallel coordination of infrastructure layers)
export interface IDataLayer {
  getUser(id: string): Promise<User>;
  setUser(id: string, user: User): Promise<void>;
}

class UserDataLayer implements IDataLayer {
  constructor(
    private repository: IUserRepository,    // Independent dependency
    private cache: ICacheLayer,              // Independent dependency
    private webSocket: IWebSocketLayer       // Independent dependency
  ) {}
  
  async getUser(id: string): Promise<User> {
    // Intelligent coordination between independent layers
    const cached = await this.cache.get(`user:${id}`);
    if (cached && this.isDataFresh(cached)) {
      return cached;
    }
    
    // Repository access (independent from cache/websocket)
    const user = await this.repository.findById(id);
    if (user) {
      const ttl = this.calculateOptimalTTL(user);
      
      // Parallel cache and WebSocket operations
      await Promise.all([
        // Cache storage (independent operation)
        this.cache.set(`user:${id}`, user, { ttl }),
        // Real-time setup (independent operation)
        this.setupRealTimeUpdates(user)
      ]);
    }
    return user;
  }
}

// 3. Service Layer (business logic only)
export interface IUserService {
  getUser(id: string): Promise<User>;
}

@Injectable()
class UserService implements IUserService {
  constructor(
    @Inject(TYPES.DATA_LAYER) private dataLayer: IDataLayer
  ) {}
  
  async getUser(id: string): Promise<User> {
    // Business logic validation
    if (!id) {
      throw new Error('User ID is required');
    }
    
    // Access data through Data Layer only
    const user = await this.dataLayer.getUser(id);
    
    // Business logic transformation
    return this.sanitizeUserData(user);
  }
  
  private sanitizeUserData(user: User): User {
    // Remove sensitive data
    const { password, ...sanitized } = user;
    return sanitized;
  }
}

// 4. Hook Layer (UI logic only)
export const useUser = (userId: string) => {
  const [state, setState] = useState({
    user: null,
    isLoading: false,
    error: null
  });
  
  // Service access through DI container only
  const userService = useDIContainer().getUserService();
  
  const actions = {
    loadUser: async () => {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      try {
        const user = await userService.getUser(userId);
        setState(prev => ({ ...prev, user, isLoading: false }));
      } catch (error) {
        setState(prev => ({ ...prev, error, isLoading: false }));
      }
    }
  };
  
  useEffect(() => {
    actions.loadUser();
  }, [userId]);
  
  return { ...state, ...actions };
};

// 5. Component Layer (pure UI only)
const UserProfile: React.FC<{ userId: string }> = ({ userId }) => {
  const { user, isLoading, error, loadUser } = useUser(userId);
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!user) return <NotFound />;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
};

---

## 📚 Additional Resources

### **Architecture Decision Records (ADRs)**
For detailed architectural decisions and their rationale, refer to the ADRs documentation.

### **Core Modules Documentation**
- [Core Modules Comparative Analysis](./CORE_MODULES_ANALYSIS.md)
- [Black Box Module Pattern Guide](./BLACKBOX_PATTERN_GUIDE.md)
- [SOLID Compliance Assessment](./SOLID_COMPLIANCE_GUIDE.md)

### **Implementation Guides**
- [Data Layer Implementation](./DATA_LAYER_IMPLEMENTATION.md)
- [UI Library Modularization](../../ui-library/docs/guides/UI_LIBRARY_MODULARIZATION_GUIDE.md)
- [Theme System Migration](../../../packages/@quiet-space/core-theming/MIGRATION_GUIDE.md)

### **Dependency Inversion**
For detailed dependency inversion principles and implementation, see the Dependency Inversion Guide.

### **Development Guidelines**
For day-to-day development practices and coding standards, see the Development Guidelines.

---

**Last Updated**: February 2, 2026  
**Version**: 1.0.0  
**Architecture Score**: 95%+ (Enterprise Grade)
