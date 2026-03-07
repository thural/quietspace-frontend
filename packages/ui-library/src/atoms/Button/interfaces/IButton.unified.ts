/**
 * Unified Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseButtonProps } from './IButton.base';
import type { IInteractiveButtonProps } from './IButton.interactive';
import type { IAnimatedButtonProps } from './IButton.animated';
import type { IDataButtonProps } from './IButton.data';

/**
 * Unified Button Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete button with all capabilities
 * - IBaseButtonProps: All display functionality
 * - IInteractiveButtonProps: All interaction functionality
 * - IAnimatedButtonProps: All animation functionality
 * - IDataButtonProps: All data functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface IButtonProps extends
  IBaseButtonProps,
  IInteractiveButtonProps,
  IAnimatedButtonProps,
  IDataButtonProps {
  // Inherits ALL functionality from atomic interfaces:
  // - Display: buttonVariant, size, fullWidth, rounded, outlined, gradient, type, shape
  // - State: disabled, loading, error, success, warning, info
  // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
  // - Icons: icon, position, size, color, showIcon, spacing, onIconClick
  // - Interaction: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
  // - Events: onClick, onMouseEnter, onMouseLeave, onFocus, onBlur, onKeyDown, onKeyUp
  // - Animation: duration, easing, delay, repeat, animationVariant, animate
  // - Data: onDataFetch, dataState, data, autoRefresh, retry logic
  // - Component-specific: interactiveVariant, animationDuration, fetchOnClick, etc.
}

/**
 * Legacy ButtonProps interface for backward compatibility
 * @deprecated Use IButtonProps instead
 */
export interface ButtonProps extends IButtonProps { }
