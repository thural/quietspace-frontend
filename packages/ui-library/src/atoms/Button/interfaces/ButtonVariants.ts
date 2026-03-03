/**
 * Button Variants Interfaces
 * 
 * TypeScript interfaces for button variant components following
 * enterprise-grade patterns for comprehensive type safety.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Icon Button Props
 */
export interface IIconButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Icon to display */
  icon: ReactNode;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Button size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Button shape */
  shape?: 'rounded' | 'square' | 'circle';
  
  /** Tooltip text */
  tooltip?: string;
  
  /** Tooltip position */
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  
  /** Loading state */
  loading?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Button Group Item
 */
export interface IButtonGroupItem {
  /** Button ID */
  id: string;
  /** Button label */
  label: string;
  /** Button value */
  value?: any;
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /** Button disabled state */
  disabled?: boolean;
  /** Button icon */
  icon?: ReactNode;
  /** Button tooltip */
  tooltip?: string;
  /** On click handler */
  onClick?: (item: IButtonGroupItem) => void;
}

/**
 * Button Group Props
 */
export interface IButtonGroupProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Button items */
  items: IButtonGroupItem[];
  
  /** Group orientation */
  orientation?: 'horizontal' | 'vertical';
  
  /** Group variant (applied to all items unless overridden) */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Group size (applied to all items unless overridden) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Allow multiple selection */
  multiSelect?: boolean;
  
  /** Selected values */
  selectedValues?: any[];
  
  /** Default selected values */
  defaultSelectedValues?: any[];
  
  /** Group spacing */
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  
  /** Group shape */
  shape?: 'rounded' | 'square';
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On selection change */
  onSelectionChange?: (selectedValues: any[]) => void;
  
  /** On item click */
  onItemClick?: (item: IButtonGroupItem) => void;
}

/**
 * Floating Button Props
 */
export interface IFloatingButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Button content */
  children?: ReactNode;
  
  /** Button icon */
  icon?: ReactNode;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Button shape */
  shape?: 'rounded' | 'circle' | 'square';
  
  /** Position on screen */
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center';
  
  /** Distance from edges */
  distance?: 'sm' | 'md' | 'lg';
  
  /** Show shadow */
  shadow?: boolean;
  
  /** Animation on hover */
  hoverAnimation?: boolean;
  
  /** Animation on click */
  clickAnimation?: boolean;
  
  /** Extended state (for speed dial) */
  extended?: boolean;
  
  /** Extended text */
  extendedText?: string;
  
  /** Loading state */
  loading?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Loading Button Props
 */
export interface ILoadingButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Button content */
  children?: ReactNode;
  
  /** Button icon */
  icon?: ReactNode;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Button size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Loading state */
  loading?: boolean;
  
  /** Loading text */
  loadingText?: string;
  
  /** Loading spinner position */
  spinnerPosition?: 'left' | 'right' | 'center';
  
  /** Loading spinner type */
  spinnerType?: 'default' | 'dots' | 'pulse' | 'bounce';
  
  /** Progress percentage (0-100) */
  progress?: number;
  
  /** Show progress bar */
  showProgress?: boolean;
  
  /** Disable button during loading */
  disableOnLoading?: boolean;
  
  /** Hide content during loading */
  hideContentOnLoading?: boolean;
  
  /** Loading animation duration */
  loadingDuration?: number;
  
  /** Success state */
  success?: boolean;
  
  /** Success icon */
  successIcon?: ReactNode;
  
  /** Success text */
  successText?: string;
  
  /** Error state */
  error?: boolean;
  
  /** Error icon */
  errorIcon?: ReactNode;
  
  /** Error text */
  errorText?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}
