/**
 * Unified Toast Component Index - Consolidated
 * 
 * Consolidates exports from all toast implementations into a single
 * comprehensive index with clean exports and backward compatibility.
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

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as ToastPure } from '../../components/feedback/Toast/Toast';
export { default as ToastContainer } from '../../components/feedback/ToastContainer';

// Default export for convenience
export { default } from './Toast.unified';
