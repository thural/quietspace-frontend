/**
 * HaveIBeenPwnedService - Checks passwords against the HIBP API
 * Uses k-anonymity model: sends first 5 chars of SHA-1 hash
 */

const HIBP_API_URL = 'https://api.pwnedpasswords.com/range/';

export class HaveIBeenPwnedService {
  #cache = new Map();
  #cacheTimeout = 24 * 60 * 60 * 1000; // 24 hours

  /**
   * Check if a password has been pwned
   * @param {string} password - The password to check
   * @returns {Promise<{pwned: boolean, count: number}>}
   */
  async checkPassword(password) {
    // Generate SHA-1 hash
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-1', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    
    // Use k-anonymity: send first 5 chars
    const prefix = hashHex.substring(0, 5);
    const suffix = hashHex.substring(5);

    // Check cache first
    const cached = this.#cache.get(prefix);
    if (cached && Date.now() - cached.timestamp < this.#cacheTimeout) {
      const found = cached.suffixes.find(s => s.suffix === suffix);
      if (found) {
        return { pwned: true, count: found.count };
      }
      return { pwned: false, count: 0 };
    }

    try {
      const response = await fetch(`${HIBP_API_URL}${prefix}`, {
        headers: {
          'Accept': 'text/plain',
          'User-Agent': 'QuietSpace-Frontend/1.0',
        },
      });

      if (!response.ok) {
        throw new Error(`HIBP API error: ${response.status}`);
      }

      const text = await response.text();
      const suffixes = text.split('\n').map(line => {
        const [suffix, count] = line.split(':');
        return { suffix: suffix.trim().toUpperCase(), count: parseInt(count.trim(), 10) };
      }).filter(s => s.suffix);

      // Cache the results
      this.#cache.set(prefix, { suffixes, timestamp: Date.now() });

      const found = suffixes.find(s => s.suffix === suffix);
      if (found) {
        return { pwned: true, count: found.count };
      }

      return { pwned: false, count: 0 };
    } catch (error) {
      // On error, fail open (don't block the user)
      console.warn('[HaveIBeenPwned] Check failed, failing open:', error);
      return { pwned: false, count: 0, error: error.message };
    }
  }

  /**
   * Clear the cache
   */
  clearCache() {
    this.#cache.clear();
  }
}

// Singleton instance
export const haveIBeenPwnedService = new HaveIBeenPwnedService();

// Export for testing
export function createMockHaveIBeenPwnedService(overrides = {}) {
  return {
    checkPassword: vi.fn().mockResolvedValue({ pwned: false, count: 0 }),
    clearCache: vi.fn(),
    ...overrides,
  };
}