/**
 * Shared Components Index
 * 
 * Exports shared utilities, providers, and base components
 * that are used across the entire UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Base components and utilities
export { BaseClassComponent } from './base/BaseClassComponent';
export type { IBaseComponentProps, IBaseComponentState } from './base/BaseClassComponent';

// Providers
export { TokenRefreshProvider } from './providers/TokenRefreshProvider';

// Shared components
export { EmojiText } from './EmojiText';

// Shared utilities
export * from './utils';

/**
 * Shared interfaces and types
 */
export type {
  ISharedComponentProps,
  ISharedComponentState
} from './interfaces';
