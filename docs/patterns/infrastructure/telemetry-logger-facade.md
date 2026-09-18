# Telemetry Logger Facade

## Overview

This document defines the `LoggerService` facade for structured logging and crash reporting. The facade abstracts the underlying telemetry vendor (Sentry, Datadog, Console, etc.), enabling vendor swaps without modifying feature-level code.

**Rule:** All logging goes through the `LoggerService` facade. Direct `console.*`, `Sentry.*`, or vendor-specific calls in feature code are forbidden.

---

## LoggerService Facade Contract

```javascript
// src/modules/logging/index.js

export const LoggerService = {
  // Structured logging
  debug(message, context = {}),
  info(message, context = {}),
  warn(message, context = {}),
  error(message, context = {}),
  critical(message, context = {}),
  
  // Crash reporting
  captureException(error, context = {}),
  captureMessage(message, level = 'error', context = {}),
  
  // Context management
  setUserContext(user),
  setTag(key, value),
  setContext(name, context),
  clearContext(),
  
  // Breadcrumbs
  addBreadcrumb(breadcrumb),
  
  // Performance
  startTransaction(name, options),
  finishTransaction(transaction),
  
  // Lifecycle
  init(options),
  flush(),
  close(),
  
  // Testing
  createMock: createMockLoggerService,
};

export default LoggerService;
export function registerLoggerService(registry) {
  registry.register('logger', LoggerService);
}
```

---

## Logging Levels

| Level | Severity | Use Case | Sampling |
|-------|----------|----------|----------|
| `debug` | 0 | Verbose diagnostic info | 1% (dev only) |
| `info` | 1 | General operational info | 10% |
| `warn` | 2 | Recoverable issues, deprecations | 100% |
| `error` | 3 | Non-fatal errors, failed operations | 100% |
| `critical` | 4 | Fatal errors, crashes, data loss | 100% |

---

## Structured Logging

All log methods accept a `context` object for structured data:

```javascript
// ✅ Correct — structured context
logger.info('Feed loaded', {
  feedType: 'home',
  postCount: 25,
  loadTimeMs: 142,
  userId: 'user_123',
  requestId: 'req_abc',
});

// ✅ Correct — error with context
logger.error('Failed to send message', {
  chatId: 'chat_456',
  messageId: 'msg_789',
  errorCode: 'NETWORK_ERROR',
  retryCount: 2,
  networkType: 'wifi',
});

// ❌ Forbidden — string interpolation
logger.error(`Failed to send message to chat ${chatId}`);

// ❌ Forbidden — missing context
logger.error('Failed to send message');
```

**Required Context Fields:**

| Field | Description | Required |
|-------|-------------|----------|
| `requestId` | Unique request trace ID | For errors |
| `userId` | Authenticated user ID | For user actions |
| `component` | Component name (e.g., `FeedContainer`) | Always |
| `action` | Action being performed | For errors |
| `durationMs` | Operation duration | For performance |

---

## Crash Reporting

### Automatic Exception Capture

```javascript
// Global error handler (installed at app bootstrap)
window.addEventListener('error', (event) => {
  logger.captureException(event.error, {
    component: 'GlobalErrorHandler',
    action: 'unhandled_error',
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
  });
});

window.addEventListener('unhandledrejection', (event) => {
  logger.captureException(event.reason, {
    component: 'GlobalErrorHandler',
    action: 'unhandled_rejection',
  });
});
```

### Presenter Error Boundary Integration

```javascript
// src/modules/error/boundary.js

export function createPresenterErrorBoundary({ onError, onFallback } = {}) {
  return function withErrorBoundary(presenter, onInitFn) {
    const originalOnInit = onInitFn || presenter.onInit;

    presenter.onInit = function wrappedOnInit(...args) {
      try {
        return originalOnInit.apply(this, args);
      } catch (error) {
        // Capture to telemetry
        logger.captureException(error, {
          component: presenter.constructor?.name || 'UnknownPresenter',
          action: 'onInit',
          userId: this.services.auth?.getUser()?.id,
        });

        onError?.(error, presenter);

        emit(EVENT.APP_ERROR, {
          presenter: presenter.constructor?.name || 'UnknownPresenter',
          error: error.message,
          stack: error.stack,
        });

        if (presenter.view?.setError) {
          presenter.view.setError(error);
        } else if (onFallback) {
          onFallback(error, presenter);
        }

        return undefined;
      }
    };

    return presenter;
  };
}
```

---

## Context Management

### User Context

```javascript
// On sign-in
logger.setUserContext({
  id: user.id,
  email: user.email,
  username: user.username,
  plan: user.plan,
  permissions: user.permissions,
});

// On sign-out
logger.clearContext();
```

### Tags (High-Cardinality Dimensions)

```javascript
// Set once per session/request
logger.setTag('app_version', '1.2.3');
logger.setTag('build_number', '456');
logger.setTag('environment', 'production');
logger.setTag('feature_flag:new_feed', 'enabled');

// Dynamic tags per operation
logger.setTag('feed_type', 'home');
logger.setTag('chat_type', 'group');
```

### Custom Context

```javascript
// Named context objects
logger.setContext('feed', {
  type: 'home',
  algorithm: 'ranking_v2',
  cursor: 'abc123',
});

logger.setContext('chat', {
  chatId: 'chat_123',
  participantCount: 5,
  isGroup: true,
});

// Clear when leaving scope
logger.clearContext('chat');
```

---

## Breadcrumbs

Breadcrumbs provide a trail of events leading to an error:

```javascript
// Automatic breadcrumbs (installed via logger.init)
logger.addBreadcrumb({
  type: 'navigation',
  category: 'router',
  message: 'Navigated to /feed',
  data: { from: '/profile', to: '/feed' },
  timestamp: Date.now(),
});

// Manual breadcrumbs for important events
logger.addBreadcrumb({
  type: 'user_action',
  category: 'feed',
  message: 'User liked post',
  data: { postId: 'post_123', reaction: 'like' },
  level: 'info',
});
```

**Automatic Breadcrumb Sources:**
- Route changes (`router` category)
- API requests (`http` category)
- UI interactions (`ui` category)
- Console logs (`console` category)
- Errors (`error` category)

---

## Performance Monitoring

### Transactions

```javascript
// Start a transaction
const transaction = logger.startTransaction('feed.load', {
  op: 'ui.feed.load',
  tags: { feedType: 'home' },
});

// ... perform work ...

// Finish with status
transaction.finish('ok'); // or 'error', 'cancelled'

// With async/await
async function loadFeed() {
  const transaction = logger.startTransaction('feed.load');
  try {
    const data = await feedService.load();
    transaction.finish('ok');
    return data;
  } catch (error) {
    transaction.finish('error');
    throw error;
  }
}
```

### Spans (Nested Operations)

```javascript
const transaction = logger.startTransaction('post.create');

const span1 = transaction.startChild({ op: 'validation', description: 'Validate post' });
await validatePost(post);
span1.finish();

const span2 = transaction.startChild({ op: 'api', description: 'POST /api/posts' });
const response = await api.post('/posts', post);
span2.finish();

transaction.finish('ok');
```

---

## Vendor Abstraction

### Supported Vendors

| Vendor | Package | Use Case |
|--------|---------|----------|
| Console | Built-in | Development, CI |
| Sentry | `@sentry/browser` | Production crash reporting |
| Datadog | `@datadog/browser-rum` | APM + RUM |
| LogRocket | `@logrocket/browser` | Session replay |
| Custom | Custom adapter | Internal tools |

### Adapter Pattern

```javascript
// src/modules/logging/adapters/consoleAdapter.js

export const consoleAdapter = {
  init(options) { /* noop */ },
  
  debug(message, context) {
    console.debug(`[DEBUG] ${message}`, context);
  },
  
  info(message, context) {
    console.info(`[INFO] ${message}`, context);
  },
  
  warn(message, context) {
    console.warn(`[WARN] ${message}`, context);
  },
  
  error(message, context) {
    console.error(`[ERROR] ${message}`, context);
  },
  
  critical(message, context) {
    console.error(`[CRITICAL] ${message}`, context);
  },
  
  captureException(error, context) {
    console.error(`[EXCEPTION] ${error.message}`, { ...context, stack: error.stack });
  },
  
  captureMessage(message, level, context) {
    console[level](`[${level.toUpperCase()}] ${message}`, context);
  },
  
  setUserContext(user) { /* noop */ },
  setTag(key, value) { /* noop */ },
  setContext(name, context) { /* noop */ },
  clearContext() { /* noop */ },
  addBreadcrumb(breadcrumb) { /* noop */ },
  startTransaction(name, options) { return noopTransaction; },
  flush() { return Promise.resolve(); },
  close() { /* noop */ },
};
```

### Vendor Configuration

```javascript
// src/bootstrap.js

import { LoggerService, registerLoggerService } from '@/modules/logging';
import { sentryAdapter } from '@/modules/logging/adapters/sentryAdapter';
import { consoleAdapter } from '@/modules/logging/adapters/consoleAdapter';

const adapter = process.env.NODE_ENV === 'production' ? sentryAdapter : consoleAdapter;

LoggerService.init({
  adapter,
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  release: process.env.APP_VERSION,
  tracesSampleRate: 0.1,
  profilesSampleRate: 0.1,
  beforeSend(event) {
    // Filter PII
    if (event.user?.email) delete event.user.email;
    return event;
  },
});

registerLoggerService(ServiceRegistry);
```

---

## Testing

### Mock Logger

```javascript
// src/modules/logging/mock.js

export function createMockLoggerService(overrides = {}) {
  const mockFns = {
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    critical: vi.fn(),
    captureException: vi.fn(),
    captureMessage: vi.fn(),
    setUserContext: vi.fn(),
    setTag: vi.fn(),
    setContext: vi.fn(),
    clearContext: vi.fn(),
    addBreadcrumb: vi.fn(),
    startTransaction: vi.fn(() => ({
      finish: vi.fn(),
      startChild: vi.fn(() => ({ finish: vi.fn() })),
    })),
    flush: vi.fn(() => Promise.resolve()),
    close: vi.fn(),
    ...overrides,
  };
  
  return mockFns;
}
```

### Assertion Helpers

```javascript
// test/utils/loggerAssertions.js

export function expectLogLevel(logger, level, count) {
  expect(logger[level]).toHaveBeenCalledTimes(count);
}

export function expectErrorCaptured(logger, errorMessage) {
  expect(logger.captureException).toHaveBeenCalledWith(
    expect.any(Error),
    expect.objectContaining({
      component: expect.any(String),
      action: expect.any(String),
    })
  );
  
  const call = logger.captureException.mock.calls.find(
    ([, context]) => context.error?.message === errorMessage
  );
  expect(call).toBeDefined();
}

export function expectContextSet(logger, contextName, expectedContext) {
  expect(logger.setContext).toHaveBeenCalledWith(
    contextName,
    expect.objectContaining(expectedContext)
  );
}
```

### Test Example

```javascript
// test/components/FeedContainerPresenter.test.js

import { createMockLoggerService } from '@/modules/logging/mock.js';
import { expectErrorCaptured } from '@/test/utils/loggerAssertions';

test('captures error when feed load fails', async () => {
  const mockLogger = createMockLoggerService();
  const presenter = new FeedContainerPresenter(view, { props });
  
  presenter.injectServices({ 
    feed: mockFeedService, 
    logger: mockLogger 
  });
  
  // Simulate feed load failure
  mockFeedService.load.mockRejectedValue(new Error('NETWORK_ERROR'));
  await presenter.onInit({});
  
  expectErrorCaptured(mockLogger, 'NETWORK_ERROR');
  expect(logger.setContext).toHaveBeenCalledWith('feed', expect.any(Object));
});
```

---

## Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Facade Only** | All logging via `LoggerService` — no direct `console.*`, `Sentry.*`, etc. |
| **Structured Context** | All log calls include `context` object with required fields |
| **Error Capture** | All errors captured via `logger.captureException()` |
| **User Context** | Set on sign-in, cleared on sign-out |
| **Breadcrumbs** | Automatic for navigation, API, UI; manual for key actions |
| **Vendor Swap** | Production uses Sentry/Datadog; dev uses Console — zero feature code changes |
| **PII Filtering** | `beforeSend` hook filters sensitive data |

---

## In The Codebase

| File | Role |
|------|------|
| `src/modules/logging/index.js` | LoggerService facade |
| `src/modules/logging/adapters/consoleAdapter.js` | Dev console adapter |
| `src/modules/logging/adapters/sentryAdapter.js` | Production Sentry adapter |
| `src/modules/logging/mock.js` | `createMockLoggerService` |
| `src/bootstrap.js` | Logger initialization with vendor selection |

---

## Verification

```bash
# Verify facade exists
ls -la src/modules/logging/index.js

# Verify no direct console.* in feature code (except logging module)
grep -rn "console\." src/components/ src/services/ --include="*.js" | grep -v "logging/"

# Verify no direct Sentry imports
grep -rn "import.*Sentry\|from '@sentry/" src/ --include="*.js" | grep -v "logging/adapters/"

# Verify logger usage
grep -rn "logger\." src/ --include="*.js" | head -20

# Verify mock
ls -la src/modules/logging/mock.js

# Verify adapter pattern
ls -la src/modules/logging/adapters/

# Verify bootstrap initialization
grep -rn "LoggerService.init" src/bootstrap.js
```