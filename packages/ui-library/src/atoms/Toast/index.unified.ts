/**
 * Unified Toast Component Index - Consolidated
 * 
 * Consolidates exports from all toast implementations into a single
 * comprehensive index with clean exports.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Toast } from './Toast.unified';
export type {
  IToastProps,
  IToastState,
  IToastItem,
  ToastType,
  ToastPosition
} from './Toast.unified';

// Default export for convenience
export { default } from './Toast.unified';
