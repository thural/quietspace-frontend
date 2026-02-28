/**
 * Unified Badge Component Index - Consolidated
 * 
 * Consolidates exports from all badge implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Badge } from './Badge.unified';
export type { IBadgeProps, IBadgeState, BadgeVariant, BadgeColor } from './Badge.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as BadgeDisplay } from '../../components/display/Badge/Badge';
export { default as BadgeBase } from '../../components/display/Badge';

// Default export for convenience
export { default } from './Badge.unified';
