/**
 * Unified Image Component Index - Consolidated
 * 
 * Consolidates exports from all image implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Image } from './Image.unified';
export type { IImageProps, IImageState, ImageFit } from './Image.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as ImageOriginal } from './Image';

// Legacy interfaces for backward compatibility
export type { IImageProps as IImagePropsLegacy } from './interfaces';

// Default export for convenience
export { default } from './Image.unified';
