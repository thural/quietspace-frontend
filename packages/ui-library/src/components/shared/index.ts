/**
 * Shared Components Index
 * 
 * Exports all shared components moved from main-app.
 */

// Emoji Text Component
export { EmojiText } from './EmojiText';
export type { EmojiTextProps } from './EmojiText';

// Error Components
export * from './errors';

// Base Components
export { BaseClassComponent } from '../base/BaseClassComponent';
export type { IBaseComponentProps, IBaseComponentState } from '../base/BaseClassComponent';

// Higher-Order Components (HOCs)
export * from './hoc';

// Provider Components
export * from './providers';
