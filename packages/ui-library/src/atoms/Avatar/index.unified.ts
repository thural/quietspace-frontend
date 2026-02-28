/**
 * Unified Avatar Component Index - Consolidated
 * 
 * Consolidates exports from all avatar implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Avatar } from './Avatar.unified';
export type { IAvatarProps, IAvatarState, AvatarVariant } from './Avatar.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as AvatarOriginal } from './Avatar';

// Legacy interfaces for backward compatibility
export type { IAvatarProps as IAvatarPropsLegacy } from './interfaces/Avatar';

// Default export for convenience
export { default } from './Avatar.unified';
