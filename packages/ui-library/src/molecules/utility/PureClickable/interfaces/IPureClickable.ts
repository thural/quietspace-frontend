/**
 * Interface for PureClickable component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure clickable props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - No business logic dependencies
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Clickable variant types
 * 
 * Defines the possible visual variants for the clickable component.
 */
export type ClickableVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost' | 'link';

/**
 * Clickable size types
 * 
 * Defines the possible size options for the clickable component.
 */
export type ClickableSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Props interface for PureClickable component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureClickableProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Clickable variant */
  variant?: ClickableVariant;

  /** Clickable size */
  size?: ClickableSize;

  /** Disabled state */
  disabled?: boolean;

  /** Loading state */
  loading?: boolean;

  /** Loading text to display */
  loadingText?: string;

  /** Full width */
  fullWidth?: boolean;

  /** Left icon */
  leftIcon?: ReactNode;

  /** Right icon */
  rightIcon?: ReactNode;

  /** Click handler */
  onClick?: (event: React.MouseEvent | React.KeyboardEvent) => void;

  /** Focus handler */
  onFocus?: () => void;

  /** Blur handler */
  onBlur?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** ARIA label for accessibility */
  'aria-label'?: string;

  /** Children elements */
  children?: ReactNode;
}

/**
 * State interface for PureClickable component
 * 
 * Pure UI component state - only manages UI-specific state
 * like pressed state.
 */
export interface IPureClickableState {
  /** Whether the button is currently pressed */
  isPressed: boolean;
}
