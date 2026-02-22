/**
 * Rate Limiting Configuration
 *
 * Project-specific rate limiting settings extracted from core-authentication module.
 * Provides centralized rate limiting configuration for QuietSpace application.
 */

export interface RateLimitConfig {
  login: {
    maxAttempts: number;
    windowMs: number;
    progressiveDelay: boolean;
    lockoutDuration: number;
  };
  registration: {
    maxAttempts: number;
    windowMs: number;
    progressiveDelay: boolean;
    lockoutDuration: number;
  };
  passwordReset: {
    maxAttempts: number;
    windowMs: number;
    progressiveDelay: boolean;
    lockoutDuration: number;
  };
  accountUnlock: {
    maxAttempts: number;
    windowMs: number;
    progressiveDelay: boolean;
    lockoutDuration: number;
  };
  global: {
    maxRequestsPerWindow: number;
    windowMs: number;
    enableDdoSProtection: boolean;
    ddosThreshold: number;
  };
}

export const QUIET_SPACE_RATE_LIMIT_CONFIG: RateLimitConfig = {
  login: {
    maxAttempts: 5,
    windowMs: 900000, // 15 minutes
    progressiveDelay: true,
    lockoutDuration: 900000 // 15 minutes
  },
  registration: {
    maxAttempts: 3,
    windowMs: 3600000, // 1 hour
    progressiveDelay: true,
    lockoutDuration: 1800000 // 30 minutes
  },
  passwordReset: {
    maxAttempts: 3,
    windowMs: 3600000, // 1 hour
    progressiveDelay: true,
    lockoutDuration: 1800000 // 30 minutes
  },
  accountUnlock: {
    maxAttempts: 3,
    windowMs: 3600000, // 1 hour
    progressiveDelay: true,
    lockoutDuration: 1800000 // 30 minutes
  },
  global: {
    maxRequestsPerWindow: 1000,
    windowMs: 900000, // 15 minutes
    enableDdoSProtection: true,
    ddosThreshold: 500
  }
};

export function createRateLimitConfig(overrides?: Partial<RateLimitConfig>): RateLimitConfig {
  return {
    ...QUIET_SPACE_RATE_LIMIT_CONFIG,
    ...overrides
  };
}
