/**
 * Interface for PureConditional component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure conditional props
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
 * Props interface for PureConditional component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureConditionalProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Condition to evaluate */
  condition?: boolean | null | undefined;

  /** Fallback content when condition is false */
  fallback?: ReactNode | (() => ReactNode);

  /** Show loading state */
  showLoading?: boolean;

  /** Show empty state when condition is false and no fallback */
  showEmpty?: boolean;

  /** Loading text to display */
  loadingText?: string;

  /** Loading component to render */
  loadingComponent?: ReactNode;

  /** Empty text to display */
  emptyText?: string;

  /** Empty component to render */
  emptyComponent?: ReactNode;

  /** Error message to display */
  error?: string;

  /** Error component to render */
  errorComponent?: ReactNode;

  /** Show retry button in error state */
  showRetry?: boolean;

  /** Wrapper props for the content container */
  wrapperProps?: {
    style?: React.CSSProperties;
    className?: string;
  };

  /** Retry handler */
  onRetry?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements to render when condition is true */
  children?: ReactNode | (() => ReactNode);
}

/**
 * State interface for PureConditional component
 * 
 * Pure UI component state - only manages UI-specific state
 * like error handling.
 */
export interface IPureConditionalState {
  /** Whether an error occurred */
  hasError: boolean;

  /** Error message for display */
  errorMessage: string | null;
}
