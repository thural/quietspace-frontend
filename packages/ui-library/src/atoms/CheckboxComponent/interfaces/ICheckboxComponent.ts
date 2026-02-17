/**
 * Checkbox Component Interfaces
 */

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: any;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

export interface ICheckboxProps extends BaseComponentProps {
  checked?: boolean;
  disabled?: boolean;
  variant?: 'default' | 'primary' | 'secondary';
  label?: string;
  onChange?: (checked: boolean) => void;

  // Enhanced props for CheckBox compatibility
  value?: string | number;
  name?: string;
  required?: boolean;
  autoFocus?: boolean;

  // Event handling compatibility
  onValueChange?: (value: string | number, checked: boolean) => void;

  // Accessibility
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

export interface ICheckboxState {
  isFocused: boolean;
}
