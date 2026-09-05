import { createMockLoggerService } from './mock.js';

const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };

let currentLevel = 'debug';

/**
 * Create a logger with optional context.
 * @param {Object} [context] - Default context for all log calls
 * @returns {import('./types.js').LoggerService}
 */
function createLogger(context = {}) {
  const logger = {
    debug(message, ctx = {}) {
      if (LEVELS[currentLevel] > LEVELS.debug) return;
      const prefix = ctx.component ? `[${ctx.component}]` : '';
      console.debug(`${prefix} ${message}`, ctx.data ?? '');
    },

    info(message, ctx = {}) {
      if (LEVELS[currentLevel] > LEVELS.info) return;
      const prefix = ctx.component ? `[${ctx.component}]` : '';
      console.info(`${prefix} ${message}`, ctx.data ?? '');
    },

    warn(message, ctx = {}) {
      if (LEVELS[currentLevel] > LEVELS.warn) return;
      const prefix = ctx.component ? `[${ctx.component}]` : '';
      console.warn(`${prefix} ${message}`, ctx.data ?? '');
    },

    error(message, ctxOrError = {}) {
      if (LEVELS[currentLevel] > LEVELS.error) return;
      if (ctxOrError instanceof Error) {
        console.error(message, ctxOrError);
      } else {
        const prefix = ctxOrError.component ? `[${ctxOrError.component}]` : '';
        console.error(`${prefix} ${message}`, ctxOrError.data ?? '');
      }
    },

    setLevel(level) {
      currentLevel = level;
    },

    child(defaultContext) {
      return createLogger({ ...context, ...defaultContext });
    },

    createMock: createMockLoggerService,
  };

  return logger;
}

/**
 * LoggerService facade.
 * Wraps console.* calls with a structured logging interface.
 * @type {import('./types.js').LoggerService}
 */
export const LoggerService = createLogger();

export default LoggerService;

/**
 * Register LoggerService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerLoggerService(registry) {
  registry.register('logger', LoggerService);
}
