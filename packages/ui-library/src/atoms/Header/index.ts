/**
 * Header Component
 * 
 * Revolutionary atomic header component with complete generalized patterns
 * and maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Main unified component
export { default as Header } from './Header';

// Atomic components for tree-shaking
export { default as BaseHeader } from './Header.base';
export { default as InteractiveHeader } from './Header.interactive';

// Interfaces
export type {
  IHeaderProps,
  IBaseHeaderProps,
  IInteractiveHeaderProps,
  HeaderVariant,
  HeaderSize,
  IAvatarConfig,
  IActionConfig
} from './interfaces/index';
