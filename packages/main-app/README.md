# QuietSpace | Social Media without the distraction

## Overview

QuietSpace is a social media application designed for meaningful digital interactions through a simple interface. Built with modern web technologies, the platform focuses on user experience and demonstrates enterprise-grade software engineering practices with comprehensive core modules.

**This is the main application package within the QuietSpace monorepo.** For the complete project structure, see the [root README](../../README.md).

## Key Features

### User Experience
- **Secure Authentication**: Multi-factor authentication with rate limiting and security
- **Responsive Design**: Works seamlessly across all device sizes
- **Dark Mode**: Theme switching with WCAG accessibility compliance
- **Accessibility**: WCAG 2.1 AA compliance with high contrast and screen reader support
- **Plugin Architecture**: Extensible theming system with sandboxed plugins

### Communication Capabilities
- **Feed Management**: Create, edit, and delete posts with rich media support
- **WebSocket Communication**: Real-time chat with optimized connection management
- **Infinite Scrolling**: Efficient data loading with predictive caching
- **Real-time Updates**: Live feed updates and instant messaging with dependency management

### Advanced Architecture
- **7-Layer Architecture**: Component → Hook → DI → Service → Data → Cache/Repository/WebSocket
- **Layer Separation**: Each layer maintains single responsibility with clean interfaces
- **Dependency Injection**: Feature-specific containers with health monitoring
- **Modular Structure**: Standardized organization with comprehensive testing
- **Type-Safe Development**: TypeScript with strict typing and error handling
- **Performance Optimization**: Memory pooling, leak detection, and advanced caching strategies

## Architecture Overview

### 7-Layer Architecture

The project implements clean architecture with enterprise-grade layer separation:

```
Component Layer (Pure UI)
    ↓
Hook Layer (UI Logic + DI Access)
    ↓
DI Container (Dependency Resolution + Health Monitoring)
    ↓
Service Layer (Business Logic + Validation)
    ↓
Data Layer (Data Coordination + Performance Monitoring)
    ↓
Cache Layer (Advanced Caching + Memory Optimization)
    ↓
Repository Layer (Data Access + Input Validation)
    ↓
WebSocket Layer (Real-time Communication + Rate Limiting)
```

**Layer Responsibilities:**
- **Component Layer**: UI rendering and local state management only
- **Hook Layer**: UI logic, state transformation, DI container access with performance tracking
- **Service Layer**: Business logic, validation, data layer dependency with comprehensive error handling
- **Data Layer**: Data coordination between cache, repository, and WebSocket layers with performance metrics
- **Cache Layer**: Advanced caching with warming, predictive algorithms, and memory optimization
- **Repository Layer**: Data access with comprehensive input validation and security
- **WebSocket Layer**: Real-time communication with rate limiting and connection optimization

### Advanced Dependency Injection System

Feature-specific DI containers provide:
- **AuthContainer**: Authentication with MFA, rate limiting, and security monitoring
- **AnalyticsContainer**: Performance analytics and reporting with data aggregation
- **NotificationContainer**: Real-time notifications with priority queuing
- **ContentContainer**: Content management with validation and optimization
- **ThemeContainer**: UI theming with plugin architecture and accessibility features

### Core Modules Architecture

The project features a comprehensive core modules system at `src/core/modules/`:

```
src/core/modules/
├── authentication/     # Auth with MFA, rate limiting, security
├── caching/           # Advanced caching with warming, prediction, optimization
├── dependency-injection/ # DI containers with health monitoring
├── network/           # Network layer with validation, retry, error handling
├── theming/           # Theme system with plugins, accessibility
├── websocket/         # Real-time communication with optimization
├── error/             # Centralized error handling and reporting
└── logging/           # Comprehensive logging and performance tracking
```

### Feature Structure

Each feature follows standardized organization with enterprise patterns:
```
src/features/[feature]/
├── domain/          # Business logic and entities
├── data/            # Data access with validation and security
├── application/     # Use cases with error handling and monitoring
├── presentation/    # UI components with accessibility
├── di/              # Feature-specific DI container with health checks
└── __tests__/       # Comprehensive test suite with coverage
```

## Technology Stack

### Frontend Framework
- **React 19.0** with TypeScript 5.5
- **Vite 5.4**: Development server and builds
- **React Router DOM 6.4**: Client-side routing

### UI Components & Styling
- **Mantine UI 7.17**: Component library with forms, modals, and progress
- **Emotion CSS 11.13**: Modern CSS-in-JS with theme integration and performance optimization
- **React Icons 5.0**: Icon set

### State Management
- **Zustand 4.5**: State management
- **React Query 5.28**: Server state synchronization and caching
- **Context API**: Global state and theme management

### Real-Time Communication
- **SockJS Client 1.6**: WebSocket implementation
- **StompJS 2.3**: WebSocket messaging protocol

### Form Handling & Validation
- **Zod 3.23**: Runtime type checking and validation
- **Mantine Form 7.17**: Form management

### HTTP & Data Fetching
- **Axios 1.13**: HTTP client with interceptors
- **React Query**: Server state management and caching

### Utility Libraries
- **date-fns 4.1**: Date manipulation
- **Day.js 1.11**: Lightweight date utility
- **React Easy Emoji 1.8**: Emoji rendering
- **React Input Emoji 5.6**: Enhanced input interactions

### Testing & Quality Assurance
- **Jest 29.7**: Unit testing with comprehensive coverage
- **Playwright 1.57**: End-to-end testing with accessibility validation
- **Testing Library**: React testing utilities with component testing
- **ESLint 9.11**: Code quality with React compiler and strict rules
- **TypeScript 5.5**: Strict typing with comprehensive error handling

### Style Architecture & Performance
- **Emotion CSS Migration**: Successfully migrated from styled-components to Emotion CSS for improved performance
- **Theme Token Integration**: 100% theme token usage across all components with zero hard-coded values
- **Enterprise Style Functions**: Comprehensive `create*Styles` functions with JSDoc documentation
- **Bundle Optimization**: Removed styled-components dependencies (~50KB reduction) and optimized CSS generation
- **Type Safety**: Full TypeScript support with proper theme token typing

### Performance & Optimization
- **Advanced Caching**: Multi-layer caching with warming and prediction
- **Memory Management**: Object pooling, leak detection, and optimization
- **Bundle Optimization**: Code splitting and lazy loading strategies
- **Performance Monitoring**: Real-time performance metrics and analytics

### Security & Validation
- **Input Validation**: Comprehensive validation with XSS and SQL injection prevention
- **Rate Limiting**: Advanced rate limiting with progressive delays
- **Authentication Security**: MFA, session management, and threat detection
- **Content Security**: CSP headers and security policies

## Core Modules Documentation

### Comprehensive Module System

The project includes a comprehensive core modules system providing enterprise-grade functionality:

#### Authentication Module (`src/core/modules/authentication/`)
- **Multi-Factor Authentication**: TOTP, SMS, backup codes with unified orchestration
- **Security Features**: Rate limiting, session management, threat detection
- **Enterprise Patterns**: Service layer, repository pattern, dependency injection
- **Documentation**: Complete API reference and usage examples

#### Caching Module (`src/core/modules/caching/`)
- **Advanced Caching**: Cache warming, predictive algorithms, dependency management
- **Memory Optimization**: Object pooling, leak detection, garbage collection
- **Analytics Dashboard**: Real-time performance metrics and health monitoring
- **Enterprise Features**: Multi-provider support, configuration management

#### Network Module (`src/core/modules/network/`)
- **Input Validation**: Comprehensive validation with security measures
- **Error Handling**: Centralized error management with retry strategies
- **HTTP Client**: Advanced client with interceptors and validation middleware
- **Performance**: Connection pooling, request optimization, caching strategies

#### Theming Module (`src/core/modules/theming/`)
- **Plugin Architecture**: Extensible theming with sandboxed plugins
- **Accessibility**: WCAG 2.1 AA compliance with high contrast support
- **Theme Composition**: Advanced composition with inheritance and validation
- **Performance**: Optimized rendering with theme switching

#### WebSocket Module (`src/core/modules/websocket/`)
- **Connection Management**: Optimized connection handling with reconnection strategies
- **Cache Integration**: WebSocket cache manager with dependency management
- **Real-Time Updates**: Efficient event handling and message routing
- **Performance**: Connection pooling and optimization strategies

#### Error Module (`src/core/modules/error/`)
- **Centralized Error Handling**: Unified error management across all modules
- **Error Classification**: Comprehensive error categorization and handling
- **Error Reporting**: Detailed error tracking and analytics
- **Recovery Strategies**: Automatic error recovery with user feedback

## Project Structure

This is the **main application** package within the QuietSpace monorepo:

```
quiet-space-monorepo/
├── packages/
│   ├── main-app/           # ← YOU ARE HERE - Main application
│   │   ├── src/           # Application source code
│   │   ├── public/        # Static assets
│   │   ├── docs/          # API documentation
│   │   └── package.json   # Main app dependencies
│   └── ui-library/        # Shared UI components library
├── .github/               # CI/CD workflows
├── backup-critical-files/  # Critical file backups
└── README.md             # Root monorepo documentation
```

### Main Application Structure

```
packages/main-app/
│
├── public/                 # Static assets and entry point
│   ├── index.html
│   ├── third-party-licenses.txt
│   └── favicon.ico
│
├── src/                   # Application source code
│   ├── app/              # Application setup and routing
│   ├── components/        # Reusable UI components
│   ├── features/          # Feature-specific implementations
│   │   ├── auth/         # Authentication feature
│   │   ├── feed/         # Feed management
│   │   ├── chat/         # Real-time chat
│   │   └── profile/      # User profile management
│   ├── core/             # Core modules and infrastructure
│   │   └── modules/       # Core module implementations
│   ├── hooks/            # Custom React hooks
│   ├── styles/           # Global styles and themes
│   └── utils/            # Utility functions
│
├── docs/                  # Project documentation
│   ├── architecture/    # Architecture guides and patterns
│   ├── core-modules/     # Core modules documentation
│   └── api/             # API documentation
│
├── test/                  # Test files and configurations
│   ├── __tests__/       # Test suites
│   ├── e2e/           # End-to-end tests
│   └── components/     # Component tests
│
├── scripts/               # Build and development scripts
├── config/               # Configuration files
├── infrastructure/        # Deployment and infrastructure
├── LICENSE.md            # Proprietary license
├── THIRD_PARTY_LICENSES.md # Third-party license notices
└── package.json          # Dependencies and scripts
```

### Architecture Compliance

The project follows the **Component → Hook → DI → Service → Data → Cache/Repository/WebSocket** pattern:

- **Components** contain only UI logic
- **Hooks** provide UI logic with DI container access
- **Services** contain business logic with data layer dependency only
- **Data Layer** provides coordination between cache, repository, and WebSocket layers
- **Cache** layer handles data storage and retrieval
- **Repository** layer handles raw data access only
- **WebSocket** layer provides real-time communication

## Development Guidelines

### Enterprise Architecture Patterns

The project implements enterprise-grade architectural patterns:

#### Black Box Module Pattern
- **Clean Interfaces**: Each module exposes only well-defined public APIs
- **Hidden Implementation**: Internal details are completely hidden from consumers
- **Dependency Injection**: All dependencies are injected through containers
- **Single Responsibility**: Each module has a single, well-defined purpose

#### SOLID Principles
- **Single Responsibility**: Each class and module has one reason to change
- **Open/Closed**: Open for extension, closed for modification
- **Liskov Substitution**: Derived classes can replace base classes
- **Interface Segregation**: Small, focused interfaces
- **Dependency Inversion**: Depend on abstractions, not concretions

#### Clean Architecture
- **Layer Separation**: Strict separation between architectural layers
- **Dependency Inversion**: High-level modules don't depend on low-level modules
- **Business Logic Isolation**: Business logic is isolated from UI and infrastructure concerns
- **Testability**: All components are easily testable through dependency injection

### Code Quality Standards

- **TypeScript**: Strict mode with comprehensive error handling
- **ESLint**: React compiler integration with custom rules and strict configuration
- **Testing**: Comprehensive unit and integration tests with high coverage
- **Documentation**: Complete API documentation with usage examples
- **Performance**: Optimized rendering, caching, and memory management
- **Security**: Input validation, rate limiting, and threat detection

### Development Workflow

1. **Feature Development**: Follow standardized feature structure
2. **Code Review**: Architecture and code quality compliance
3. **Testing**: Unit, integration, and E2E testing
4. **Documentation**: Update relevant documentation
5. **Quality Assurance**: Automated checks and validation

## Getting Started

### Prerequisites
- Node.js 18+ and Yarn
- Modern web browser with ES2022+ support

### Installation

```bash
# Clone the monorepo (recommended)
git clone https://github.com/thural/QuietSpace-Frontend.git
quiet-space-monorepo
cd packages/main-app

# Install dependencies (from monorepo root)
yarn install

# Or install only main-app dependencies
yarn add

# Start development server
yarn run dev
```

### Development

```bash
# Start development server
yarn run dev

# Run tests
yarn test

# Build for production
yarn run build

# Generate third-party licenses
yarn run generate-licenses

# Run E2E tests
yarn run test:e2e

# Validate core modules
yarn run validate:all
```

## Documentation

### Architecture Documentation
- **Architecture Guide**: `docs/architecture/ARCHITECTURE_GUIDE.md`
- **Development Guidelines**: `docs/architecture/DEV_GUIDELINES.md`
- **Core Systems**: `docs/core-modules/CORE_SYSTEMS_GUIDE.md`

### API Documentation
- **Core Modules API**: `docs/api/`
- **Component Library**: Component documentation in storybook
- **Service APIs**: Service layer documentation

### Core Modules Reference
- **Authentication**: `docs/core-modules/authentication/`
- **Caching**: `docs/core-modules/caching/`
- **Network**: `docs/core-modules/network/`
- **Theming**: `docs/core-modules/theming/`
- **WebSocket**: `docs/core-modules/websocket/`

## Contributing

### Development Standards
- Follow the established architecture patterns
- Maintain strict layer separation
- Write comprehensive tests
- Update documentation
- Follow code quality standards

### Pull Request Process
1. Create feature branch from main
2. Implement changes following patterns
3. Add comprehensive tests
4. Update documentation
5. Submit pull request for review

## License

### Main Application License
This application is licensed under a **proprietary educational license** - see [LICENSE.md](LICENSE.md) for complete terms.

### Third-Party Licenses
All third-party packages are used under their respective open-source licenses. See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for complete license information.

### License Summary
- **Main Application**: Proprietary (Educational Use Only)
- **Third-Party Dependencies**: MIT (14 packages), Apache-2.0 (2 packages)
- **Total Dependencies**: 16 production packages

## Acknowledgments

Built with modern web technologies and enterprise-grade architectural patterns to demonstrate software engineering best practices.

**Third-party software attribution:** This project incorporates open-source software from numerous contributors. See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for complete attribution and license information.

## Key Development Scripts

```json
{
  "dev": "vite --port 5000",
  "build": "tsc -b && vite build",
  "test": "NODE_OPTIONS=--experimental-vm-modules jest",
  "test:watch": "NODE_OPTIONS=--experimental-vm-modules jest --watch",
  "test:coverage": "NODE_OPTIONS=--experimental-vm-modules jest --coverage",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "test:e2e:headed": "playwright test --headed",
  "lint": "eslint .",
  "preview": "vite preview",
  "serve-json": "json-server --watch db.json --port 4000"
}
```

## Development Setup

### Prerequisites
- Node.js 18+ 
- Yarn >=1.22.0
- Docker (optional)
- Playwright browsers (for E2E testing)

### Local Development

1. Clone the monorepo
```bash
git clone https://github.com/thural/QuietSpace-Frontend.git
quiet-space-monorepo
cd packages/main-app
```

2. Install dependencies
```bash
# From monorepo root (recommended)
yarn install

# Or install only main-app dependencies
yarn add
```

3. Install Playwright browsers (for E2E testing)
```bash
npx playwright install
```

4. Start development server
```bash
yarn run dev
# or 
yarn dev
```

5. Run tests
```bash
# Unit tests
yarn run test

# E2E tests
yarn run test:e2e

# All tests with coverage
yarn run test:coverage

# Validate core modules
yarn run validate:all
```

### Docker Deployment

```bash
docker-compose up --build
```

## Documentation

Documentation is available in the `/docs` directory:

### Architecture & Development
- **ARCHITECTURE_OVERVIEW.md**: System architecture guide
- **DEVELOPER_ONBOARDING.md**: Developer setup and guidelines
- **MULTI_PLATFORM_STRATEGY.md**: Cross-platform development
- **SCALABILITY_GUIDELINES.md**: System scaling and performance
- **THEME_SYSTEM_GUIDE.md**: UI theming and customization
- **RESPONSIVE_DESIGN_GUIDE.md**: Mobile-first design principles
- **MODERNIZATION_REFACTORING_GUIDE.md**: Refactoring strategies

## Testing Strategy

### Test Coverage
- **Unit Tests**: Jest testing
- **Integration Tests**: Cross-feature workflows
- **E2E Tests**: User journey testing with Playwright
- **Performance Tests**: Load testing and benchmarks
- **Accessibility Tests**: WCAG 2.1 AA compliance

### Quality Gates
- Automated ESLint and TypeScript checks
- Pre-commit hooks for code quality
- CI/CD pipeline with testing
- Security scanning and vulnerability detection

## Contact

Reach out via GitHub issues or discussions for any queries, bug reports, or feature requests.

## Project Status

**Status**: 🚧 In Development (v1.0.0 alpha)

This project is a social media platform currently in early development with:
- 7-layer architecture with data coordination
- Real-time communication and content management
- Testing framework
- Modern development toolchain
- Privacy-focused design with minimal distractions
- Dependency injection system
- Caching and real-time data integration
- Enterprise-grade core modules
- Comprehensive third-party license compliance

The system demonstrates modern software engineering practices and is actively being developed.

## Monorepo Information

This is the **main application** package within the QuietSpace monorepo. For:
- **Complete project overview**: See [root README](../../README.md)
- **UI library**: See [packages/ui-library](../ui-library/)
- **All packages**: See [packages/](../) directory

## Key Development Scripts

```json
{
  "dev": "vite --port 5000",
  "dev:web": "vite --config vite.config.web.ts --port 5000",
  "dev:mobile": "vite --config vite.config.mobile.ts --port 5001",
  "build": "yarn run generate-licenses && tsc -b && vite build",
  "build:web": "yarn run generate-licenses && tsc -b && vite build --config vite.config.web.ts",
  "build:mobile": "yarn run generate-licenses && tsc -b && vite build --config vite.config.mobile.ts",
  "build:all": "yarn run build:web && yarn run build:mobile",
  "test": "NODE_OPTIONS=--experimental-vm-modules jest",
  "test:watch": "NODE_OPTIONS=--experimental-vm-modules jest --watch",
  "test:coverage": "NODE_OPTIONS=--experimental-vm-modules jest --coverage",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "test:e2e:headed": "playwright test --headed",
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier --write .",
  "type-check": "tsc --noEmit",
  "generate-licenses": "generate-license-file --input ./package.json --output ./public/third-party-licenses.txt --overwrite",
  "validate:all": "node validation/scripts/complete-black-box-validation.cjs",
  "preview": "vite preview",
  "serve-json": "json-server --watch development/test-data/db.json --port 4000"
}
```