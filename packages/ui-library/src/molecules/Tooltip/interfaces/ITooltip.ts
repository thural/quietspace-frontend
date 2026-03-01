/**
 * Tooltip Component Interface
 * 
 * Enterprise-grade interface for tooltip component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Tooltip variant types
 */
export type TooltipVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Tooltip position types
 */
export type TooltipPosition = 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right';

/**
 * Tooltip trigger types
 */
export type TooltipTrigger = 'hover' | 'click' | 'focus' | 'manual';

/**
 * Tooltip component props interface
 */
export interface ITooltipProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Tooltip content */
  content: ReactNode;
  /** Tooltip variant for visual styling */
  variant?: TooltipVariant;
  /** Tooltip size for responsive design */
  size?: ComponentSize;
  /** Tooltip position */
  position?: TooltipPosition;
  /** Tooltip trigger type */
  trigger?: TooltipTrigger;
  /** Tooltip is disabled */
  disabled?: boolean;
  /** Tooltip is visible */
  visible?: boolean;
  /** Tooltip default visible state */
  defaultVisible?: boolean;
  /** Tooltip delay in milliseconds */
  delay?: number;
  /** Tooltip hide delay in milliseconds */
  hideDelay?: number;
  /** Tooltip max width */
  maxWidth?: string | number;
  /** Tooltip max height */
  maxHeight?: string | number;
  /** Tooltip show arrow */
  showArrow?: boolean;
  /** Tooltip arrow size */
  arrowSize?: number;
  /** Tooltip offset */
  offset?: number;
  /** Tooltip z-index */
  zIndex?: number;
  /** Tooltip follow cursor */
  followCursor?: boolean;
  /** Tooltip allow HTML content */
  allowHTML?: boolean;
  /** Tooltip interactive */
  interactive?: boolean;
  /** Tooltip placement strategy */
  placement?: 'absolute' | 'fixed';
  /** Tooltip boundary element */
  boundary?: HTMLElement | 'viewport' | 'window';
  /** Tooltip flip behavior */
  flip?: boolean;
  /** Tooltip prevent overflow */
  preventOverflow?: boolean;
  /** Tooltip custom trigger element */
  triggerElement?: ReactNode;
  /** Tooltip children */
  children?: ReactNode;
  /** Tooltip open handler */
  onOpen?: () => void;
  /** Tooltip close handler */
  onClose?: () => void;
  /** Tooltip change handler */
  onChange?: (visible: boolean) => void;
  /** Tooltip content render */
  contentRender?: (visible: boolean) => ReactNode;
  /** Tooltip arrow render */
  arrowRender?: (position: TooltipPosition) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom tooltip ID */
  id?: string;
  /** Tooltip aria label for accessibility */
  ariaLabel?: string;
  /** Tooltip aria described by */
  ariaDescribedBy?: string;
  /** Tooltip aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Tooltip style configuration interface
 */
export interface ITooltipStyleConfig {
  /** Tooltip variant */
  variant?: TooltipVariant;
  /** Tooltip size */
  size?: ComponentSize;
  /** Tooltip position */
  position?: TooltipPosition;
  /** Visible modifier */
  visible?: boolean;
  /** Interactive modifier */
  interactive?: boolean;
  /** Show arrow modifier */
  showArrow?: boolean;
  /** Arrow size */
  arrowSize?: number;
}

/**
 * Tooltip component state interface
 */
export interface ITooltipState {
  /** Whether tooltip is mounted */
  isMounted: boolean;
  /** Whether tooltip is visible */
  isVisible: boolean;
  /** Whether tooltip is hovered */
  isHovered: boolean;
  /** Whether tooltip is focused */
  isFocused: boolean;
  /** Tooltip position */
  currentPosition: TooltipPosition;
  /** Tooltip coordinates */
  coordinates: { x: number; y: number };
  /** Internal visibility state */
  internalVisible: boolean;
}

export default ITooltipProps;
