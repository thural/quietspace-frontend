/**
 * SwitchStyled Component Interfaces
 * 
 * Type definitions for the SwitchStyled component.
 */

import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

export interface ISwitchStyledProps extends BaseComponentProps {
  checked?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  labelPosition?: 'left' | 'right';
  onChange?: ((checked: boolean) => void) | React.ChangeEventHandler<HTMLInputElement>;

  // Enhanced props for Switch compatibility
  name?: string;
  required?: boolean;
  autoFocus?: boolean;

  // Event handling compatibility
  onValueChange?: (value: string | number, checked: boolean) => void;
  value?: string | number;

  // Accessibility
  ariaLabel?: string;
  ariaDescribedBy?: string;
}
