/**
 * Checks if a flag is set in a bitmask
 * @param {number} bitmask - The bitmask
 * @param {number} flag - The flag to check
 * @returns {boolean} True if flag is set
 */
export function hasFlag(bitmask, flag) {
  return (bitmask & flag) === flag;
}

/**
 * Sets a flag in a bitmask
 * @param {number} bitmask - The bitmask
 * @param {number} flag - The flag to set
 * @returns {number} The new bitmask
 */
export function setFlag(bitmask, flag) {
  return bitmask | flag;
}

/**
 * Clears a flag in a bitmask
 * @param {number} bitmask - The bitmask
 * @param {number} flag - The flag to clear
 * @returns {number} The new bitmask
 */
export function clearFlag(bitmask, flag) {
  return bitmask & ~flag;
}

/**
 * Toggles a flag in a bitmask
 * @param {number} bitmask - The bitmask
 * @param {number} flag - The flag to toggle
 * @returns {number} The new bitmask
 */
export function toggleFlag(bitmask, flag) {
  return bitmask ^ flag;
}

/**
 * Combines multiple flags into a bitmask
 * @param {...number} flags - The flags to combine
 * @returns {number} The combined bitmask
 */
export function combineFlags(...flags) {
  return flags.reduce((acc, flag) => acc | flag, 0);
}