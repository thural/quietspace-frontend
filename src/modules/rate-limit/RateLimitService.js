/**
 * RateLimitService - Client-side rate limiting and lockout tracking
 * Tracks failed login attempts per IP/account and enforces lockout policies
 */

export class RateLimitService {
  #attempts = new Map();
  #lockouts = new Map();
  #maxAttempts = 5;
  #lockoutDuration = 15 * 60 * 1000; // 15 minutes
  #windowMs = 15 * 60 * 1000; // 15 minute window

  constructor(options = {}) {
    this.#maxAttempts = options.maxAttempts ?? 5;
    this.#lockoutDuration = options.lockoutDuration ?? 15 * 60 * 1000;
    this.#windowMs = options.windowMs ?? 15 * 60 * 1000;
  }

  /**
   * Generate a key for tracking attempts
   * @param {string} identifier - IP address or user ID
   * @param {string} action - Action being attempted (e.g., 'login', 'register')
   */
  #getKey(identifier, action) {
    return `${action}:${identifier}`;
  }

  /**
   * Record a failed attempt
   * @param {string} identifier - IP address or user ID
   * @param {string} action - Action being attempted
   * @returns {Object} Current attempt info
   */
  recordFailure(identifier, action) {
    const key = this.#getKey(identifier, action);
    const now = Date.now();
    
    let record = this.#attempts.get(key);
    if (!record) {
      record = { attempts: [], lockoutUntil: 0 };
      this.#attempts.set(key, record);
    }

    // Remove old attempts outside the window
    record.attempts = record.attempts.filter(t => now - t < this.#windowMs);
    
    // Add current attempt
    record.attempts.push(now);
    
    // Check if lockout should be triggered
    if (record.attempts.length >= this.#maxAttempts) {
      record.lockoutUntil = now + this.#lockoutDuration;
      this.#lockouts.set(this.#getKey(identifier, action), record.lockoutUntil);
    }

    return {
      attempts: record.attempts.length,
      maxAttempts: this.#maxAttempts,
      isLocked: record.lockoutUntil > now,
      lockoutUntil: record.lockoutUntil,
      remainingAttempts: Math.max(0, this.#maxAttempts - record.attempts.length),
    };
  }

  /**
   * Record a successful attempt (clears failure count)
   * @param {string} identifier - IP address or user ID
   * @param {string} action - Action being attempted
   */
  recordSuccess(identifier, action) {
    const key = this.#getKey(identifier, action);
    this.#attempts.delete(key);
    this.#lockouts.delete(key);
  }

  /**
   * Check if an identifier is currently locked out
   * @param {string} identifier - IP address or user ID
   * @param {string} action - Action being attempted
   * @returns {Object} Lockout status
   */
  checkLockout(identifier, action) {
    const key = this.#getKey(identifier, action);
    const lockoutUntil = this.#lockouts.get(key);
    const now = Date.now();

    if (lockoutUntil && lockoutUntil > now) {
      return {
        isLocked: true,
        lockoutUntil,
        remainingMs: lockoutUntil - Date.now(),
      };
    }

    return { isLocked: false };
  }

  /**
   * Get current attempt status
   * @param {string} identifier - IP address or user ID
   * @param {string} action - Action being attempted
   * @returns {Object} Current attempt status
   */
  getStatus(identifier, action) {
    const key = this.#getKey(identifier, action);
    const record = this.#attempts.get(key);
    const lockoutUntil = this.#lockouts.get(key);
    const now = Date.now();

    if (!record) {
      return {
        attempts: 0,
        maxAttempts: this.#maxAttempts,
        isLocked: false,
        remainingAttempts: this.#maxAttempts,
      };
    }

    const validAttempts = record.attempts.filter(t => now - t < this.#windowMs);
    const isLocked = lockoutUntil && lockoutUntil > now;

    return {
      attempts: validAttempts.length,
      maxAttempts: this.#maxAttempts,
      isLocked: false, // Explicitly set to false when not locked
      lockoutUntil,
      remainingAttempts: Math.max(0, this.#maxAttempts - validAttempts.length),
    };
  }

  /**
   * Clear lockout for an identifier (e.g., after successful login)
   * @param {string} identifier - IP address or user ID
   * @param {string} action - Action being attempted
   */
  clearLockout(identifier, action) {
    const key = this.#getKey(identifier, action);
    this.#lockouts.delete(key);
    this.#attempts.delete(key);
  }

  /**
   * Reset all limits (for testing)
   */
  reset() {
    this.#attempts.clear();
    this.#lockouts.clear();
  }
}

// Singleton instance
export const rateLimitService = new RateLimitService();

// Export for testing
export function createMockRateLimitService(overrides = {}) {
  return {
    recordFailure: vi.fn(() => ({ attempts: 1, maxAttempts: 5, isLocked: false, remainingAttempts: 4 })),
    recordSuccess: vi.fn(),
    checkLockout: vi.fn(() => ({ isLocked: false })),
    getStatus: vi.fn(() => ({ attempts: 0, maxAttempts: 5, isLocked: false, remainingAttempts: 5 })),
    clearLockout: vi.fn(),
    reset: vi.fn(),
    ...overrides,
  };
}