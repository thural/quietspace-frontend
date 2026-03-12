/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Environment Detection Utility
 * 
 * Provides browser environment detection and safe access to browser APIs
 * with fallbacks for Node.js/testing environments.
 */

/**
 * Check if code is running in a browser environment
 */
export const isBrowser = typeof window !== 'undefined' && typeof window.location !== 'undefined';

/**
 * Get browser origin with fallback for Node.js/testing
 */
export const getBrowserOrigin = (): string => {
  if (!isBrowser) return 'http://localhost:3000'; // fallback for testing
  return window.location.origin;
};

/**
 * Get browser href with fallback for Node.js/testing
 */
export const getBrowserHref = (): string => {
  if (!isBrowser) return 'http://localhost:3000'; // fallback for testing
  return window.location.href;
};

/**
 * Safe redirect function that works in both browser and Node.js
 */
export const safeRedirect = (url: string): void => {
  if (isBrowser) {
    window.location.href = url;
  }
  // In Node.js/testing, we just log the redirect
  console.log(`[TEST] Would redirect to: ${url}`);
};

/**
 * Safe window.open function that works in both browser and Node.js
 */
export const safeWindowOpen = (url: string, target?: string): void => {
  if (isBrowser) {
    window.open(url, target || '_blank');
  }
  // In Node.js/testing, we just log the action
  console.log(`[TEST] Would open window to: ${url} with target: ${target || '_blank'}`);
};
