/**
 * PasswordHistoryService - Tracks password hashes to prevent reuse
 * Stores last N password hashes (using a secure one-way hash)
 */

export class PasswordHistoryService {
  #history = [];
  #maxHistory = 5;

  constructor(options = {}) {
    this.#maxHistory = options.maxHistory ?? 5;
  }

  /**
   * Add a new password hash to history
   * @param {string} hash - The password hash to store
   */
  addPasswordHash(hash) {
    this.#history.unshift(hash);
    if (this.#history.length > this.#maxHistory) {
      this.#history.pop();
    }
  }

  /**
   * Check if a password hash is in the history
   * @param {string} hash - The password hash to check
   * @returns {boolean} True if the hash is in history
   */
  isPasswordReused(hash) {
    return this.#history.includes(hash);
  }

  /**
   * Get the password history (hashes only)
   * @returns {string[]} Array of password hashes
   */
  getHistory() {
    return [...this.#history];
  }

  /**
   * Set the password history (for restoring from server)
   * @param {string[]} history - Array of password hashes
   */
  setHistory(history) {
    this.#history = history.slice(0, this.#maxHistory);
  }

  /**
   * Clear the password history
   */
  clearHistory() {
    this.#history = [];
  }

  /**
   * Get the max history size
   * @returns {number}
   */
  getMaxHistory() {
    return this.#maxHistory;
  }
}

// Singleton instance
export const passwordHistoryService = new PasswordHistoryService();

// Export for testing
export function createMockPasswordHistoryService(overrides = {}) {
  return {
    addPasswordHash: vi.fn(),
    isPasswordReused: vi.fn(() => false),
    getHistory: vi.fn(() => []),
    setHistory: vi.fn(),
    clearHistory: vi.fn(),
    getMaxHistory: vi.fn(() => 5),
    ...overrides,
  };
}