/**
 * DeviceFingerprintService - Generates and manages device fingerprints for trusted device tracking
 * Uses browser fingerprinting techniques to identify unique devices
 */

export class DeviceFingerprintService {
  #cache = null;

  /**
   * Generate a device fingerprint
   * @returns {Promise<string>} Device fingerprint hash
   */
  async getFingerprint() {
    if (this.#cache) {
      return this.#cache;
    }

    const components = [];

    // Screen resolution
    components.push(`screen:${screen.width}x${screen.height}x${screen.colorDepth}`);

    // Timezone
    components.push(`tz:${Intl.DateTimeFormat().resolvedOptions().timeZone}`);

    // Language
    components.push(`lang:${navigator.language}`);

    // Platform
    components.push(`platform:${navigator.platform}`);

    // Hardware concurrency
    components.push(`cores:${navigator.hardwareConcurrency || 'unknown'}`);

    // Device memory (if available)
    components.push(`memory:${navigator.deviceMemory || 'unknown'}`);

    // Touch support
    components.push(`touch:${'ontouchstart' in window}`);

    // Cookie enabled
    components.push(`cookie:${navigator.cookieEnabled}`);

    // Do Not Track
    components.push(`dnt:${navigator.doNotTrack || 'unspecified'}`);

    // Canvas fingerprint (simple)
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillText('Device fingerprint', 2, 2);
      components.push(`canvas:${canvas.toDataURL().substring(0, 50)}`);
    } catch (e) {
      components.push('canvas:unavailable');
    }

    // WebGL fingerprint (simple)
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        const vendor = gl.getParameter(gl.VENDOR);
        const renderer = gl.getParameter(gl.RENDERER);
        components.push(`webgl:${vendor}:${renderer}`);
      }
    } catch (e) {
      components.push('webgl:unavailable');
    }

    // Audio fingerprint (simple)
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      oscillator.type = 'triangle';
      oscillator.frequency.value = 10000;
      const gainNode = audioCtx.createGain();
      gainNode.gain.value = 0;
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start(0);
      oscillator.stop(0);
      components.push(`audio:${audioCtx.sampleRate}`);
    } catch (e) {
      components.push('audio:unavailable');
    }

    // User agent
    components.push(`ua:${navigator.userAgent.substring(0, 100)}`);

    // Create hash from components
    const encoder = new TextEncoder();
    const data = encoder.encode(components.join('|'));
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    this.#cache = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 32);

    return this.#cache;
  }

  /**
   * Get a short device identifier for display
   * @returns {Promise<string>} Short device ID (8 chars)
   */
  async getShortId() {
    const fp = await this.getFingerprint();
    return fp.substring(0, 8);
  }

  /**
   * Get device info for display
   * @returns {Promise<Object>} Device information
   */
  async getDeviceInfo() {
    const fp = await this.getFingerprint();
    return {
      fingerprint: fp,
      shortId: fp.substring(0, 8),
      platform: navigator.platform,
      userAgent: navigator.userAgent,
      language: navigator.language,
      screen: `${screen.width}x${screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  }

  /**
   * Clear the cached fingerprint
   */
  clearCache() {
    this.#cache = null;
  }
}

// Singleton instance
export const deviceFingerprintService = new DeviceFingerprintService();

// Export for testing
export function createMockDeviceFingerprintService(overrides = {}) {
  return {
    getFingerprint: vi.fn().mockResolvedValue('abc123def456'),
    getShortId: vi.fn().mockResolvedValue('abc123de'),
    getDeviceInfo: vi.fn().mockResolvedValue({
      fingerprint: 'abc123def456',
      shortId: 'abc123de',
      platform: 'MacIntel',
      userAgent: 'Mozilla/5.0...',
      screen: '1920x1080',
      timezone: 'America/New_York',
    }),
    clearCache: vi.fn(),
    ...overrides,
  };
}