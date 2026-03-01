/**
 * Chip Component Interface
 * 
 * Enterprise-grade interface for chip component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Chip variant types
 */
export type ChipVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Chip size types
 */
export type ChipSize = ComponentSize;

/**
 * Chip shape types
 */
export type ChipShape = 'rounded' | 'square' | 'pill';

/**
 * Chip component props interface
 */
export interface IChipProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Chip label */
  label: ReactNode;
  /** Chip variant for visual styling */
  variant?: ChipVariant;
  /** Chip size for responsive design */
  size?: ChipSize;
  /** Chip shape */
  shape?: ChipShape;
  /** Chip is disabled */
  disabled?: boolean;
  /** Chip is selected */
  selected?: boolean;
  /** Show close button */
  closable?: boolean;
  /** Chip icon */
  icon?: ReactNode;
  /** Close icon */
  closeIcon?: ReactNode;
  /** Chip href for link behavior */
  href?: string;
  /** Click handler */
  onClick?: () => void;
  /** Close handler */
  onClose?: () => void;
  /** Chip render */
  chipRender?: (props: IChipProps) => ReactNode;
  /** Label render */
  labelRender?: (label: ReactNode) => ReactNode;
  /** Icon render */
  iconRender?: (icon: ReactNode) => ReactNode;
  /** Close render */
  closeRender?: () => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom chip ID */
  id?: string;
  /** Chip aria label for accessibility */
  ariaLabel?: string;
  /** Chip aria described by */
  ariaDescribedBy?: string;
  /** Chip aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Chip style configuration interface
 */
export interface IChipStyleConfig {
  /** Chip variant */
  variant?: ChipVariant;
  /** Chip size */
  size?: ChipSize;
  /** Chip shape */
  shape?: ChipShape;
  /** Disabled modifier */
  disabled?: boolean;
  /** Selected modifier */
  selected?: boolean;
  /** Closable modifier */
  closable?: boolean;
  /** Has icon modifier */
  hasIcon?: boolean;
  /** Is link modifier */
  isLink?: boolean;
}

/**
 * Chip component state interface
 */
export interface IChipState {
  /** Whether chip is mounted */
  isMounted: boolean;
  /** Whether chip is being hovered */
  isHovered: boolean;
  /** Whether chip is being focused */
  isFocused: boolean;
}

export default IChipProps;
