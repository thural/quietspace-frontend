/**
 * TrustedDeviceService - Manages trusted devices for the user
 * Stores device fingerprints with metadata (name, last used, trusted status)
 */

export class TrustedDeviceService {
  #devices = [];
  #currentDeviceFingerprint = null;
  #maxDevices = 10;

  constructor(options = {}) {
    this.#maxDevices = options.maxDevices ?? 10;
  }

  /**
   * Initialize with device fingerprint
   * @param {string} fingerprint - Current device fingerprint
   */
  async initialize(fingerprint) {
    this.#currentDeviceFingerprint = fingerprint;
    // Load from storage
    const stored = this.#loadFromStorage();
    if (stored) {
      this.#devices = stored;
    }
    // Ensure current device is in the list
    await this.#ensureCurrentDevice();
  }

  /**
   * Ensure current device is in the trusted devices list
   */
  async #ensureCurrentDevice() {
    if (!this.#currentDeviceFingerprint) return;

    const existing = this.#devices.find(d => d.fingerprint === this.#currentDeviceFingerprint);
    if (!existing) {
      const deviceInfo = await deviceFingerprintService.getDeviceInfo();
      this.addDevice({
        fingerprint: this.#currentDeviceFingerprint,
        name: this.#generateDeviceName(deviceInfo),
        lastUsed: Date.now(),
        trusted: true,
        current: true,
      });
    } else {
      existing.lastUsed = Date.now();
      existing.current = true;
      this.#saveToStorage();
    }
  }

  /**
   * Generate a friendly device name
   * @param {Object} deviceInfo - Device information
   * @returns {string} Friendly device name
   */
  #generateDeviceName(deviceInfo) {
    const ua = deviceInfo.userAgent || '';
    let os = 'Unknown OS';
    let browser = 'Unknown Browser';

    if (ua.includes('Windows')) os = 'Windows';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Linux')) os = 'Linux';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('iOS') || ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';

    if (ua.includes('Chrome') && !ua.includes('Edg')) browser = 'Chrome';
    else if (ua.includes('Firefox')) browser = 'Firefox';
    else if (ua.includes('Safari') && !ua.includes('Chrome')) browser = 'Safari';
    else if (ua.includes('Edg')) browser = 'Edge';
    else if (ua.includes('Opera')) browser = 'Opera';

    return `${browser} on ${os}`;
  }

  /**
   * Load devices from localStorage
   * @returns {Array|null}
   */
  #loadFromStorage() {
    try {
      const stored = localStorage.getItem('trustedDevices');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Save devices to localStorage
   */
  #saveToStorage() {
    try {
      localStorage.setItem('trustedDevices', JSON.stringify(this.#devices));
    } catch (e) {
      console.warn('[TrustedDeviceService] Failed to save to storage:', e);
    }
  }

  /**
   * Get all trusted devices
   * @returns {Array} Array of device objects
   */
  getDevices() {
    return [...this.#devices].map(d => ({ ...d }));
  }

  /**
   * Get current device
   * @returns {Object|null} Current device object
   */
  getCurrentDevice() {
    return this.#devices.find(d => d.fingerprint === this.#currentDeviceFingerprint) || null;
  }

  /**
   * Add a new device
   * @param {Object} device - Device object
   * @returns {Object} Added device
   */
  addDevice(device) {
    // Remove oldest if at max
    if (this.#devices.length >= this.#maxDevices) {
      this.#devices.sort((a, b) => a.lastUsed - b.lastUsed);
      this.#devices.shift();
    }

    const newDevice = {
      fingerprint: device.fingerprint,
      name: device.name || 'Unknown Device',
      lastUsed: device.lastUsed || Date.now(),
      trusted: device.trusted !== false,
      current: device.current || false,
      createdAt: device.createdAt || Date.now(),
    };

    this.#devices.push(newDevice);
    this.#saveToStorage();
    return newDevice;
  }

  /**
   * Update a device
   * @param {string} fingerprint - Device fingerprint
   * @param {Object} updates - Updates to apply
   * @returns {Object|null} Updated device or null if not found
   */
  updateDevice(fingerprint, updates) {
    const device = this.#devices.find(d => d.fingerprint === fingerprint);
    if (!device) return null;

    Object.assign(device, updates);
    this.#saveToStorage();
    return device;
  }

  /**
   * Remove a device
   * @param {string} fingerprint - Device fingerprint
   * @returns {boolean} True if removed
   */
  removeDevice(fingerprint) {
    const index = this.#devices.findIndex(d => d.fingerprint === fingerprint);
    if (index === -1) return false;

    this.#devices.splice(index, 1);
    this.#saveToStorage();
    return true;
  }

  /**
   * Revoke trust for a device (mark as untrusted)
   * @param {string} fingerprint - Device fingerprint
   * @returns {Object|null} Updated device or null if not found
   */
  revokeTrust(fingerprint) {
    return this.updateDevice(fingerprint, { trusted: false });
  }

  /**
   * Trust a device
   * @param {string} fingerprint - Device fingerprint
   * @returns {Object|null} Updated device or null if not found
   */
  trustDevice(fingerprint) {
    return this.updateDevice(fingerprint, { trusted: true });
  }

  /**
   * Rename a device
   * @param {string} fingerprint - Device fingerprint
   * @param {string} name - New name
   * @returns {Object|null} Updated device or null if not found
   */
  renameDevice(fingerprint, name) {
    return this.updateDevice(fingerprint, { name });
  }

  /**
   * Get max devices allowed
   * @returns {number}
   */
  getMaxDevices() {
    return this.#maxDevices;
  }

  /**
   * Clear all devices
   */
  clearAllDevices() {
    this.#devices = [];
    localStorage.removeItem('trustedDevices');
  }
}

// Singleton instance
export const trustedDeviceService = new TrustedDeviceService();

// Export for testing
export function createMockTrustedDeviceService(overrides = {}) {
  return {
    initialize: vi.fn().mockResolvedValue(undefined),
    getDevices: vi.fn().mockReturnValue([]),
    getCurrentDevice: vi.fn().mockReturnValue(null),
    addDevice: vi.fn(),
    updateDevice: vi.fn(),
    removeDevice: vi.fn(),
    revokeTrust: vi.fn(),
    trustDevice: vi.fn(),
    renameDevice: vi.fn(),
    getMaxDevices: vi.fn().mockReturnValue(10),
    clearAllDevices: vi.fn(),
    ...overrides,
  };
}