/**
 * Unified Switch Component Interfaces
 * 
 * Consolidated type definitions combining features from both
 * Switch and SwitchStyled implementations.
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

/**
 * Unified Switch Component Props
 * 
 * Combines all features from both Switch and SwitchStyled implementations
 */
export interface ISwitchUnifiedProps extends BaseComponentProps {
  /** Whether the switch is checked */
  checked?: boolean;

  /** Change handler - supports both boolean and event signatures */
  onChange?: ((checked: boolean) => void) | React.ChangeEventHandler<HTMLInputElement>;

  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;

  /** Focus handler */
  onFocus?: () => void;

  /** Blur handler */
  onBlur?: () => void;

  /** Label text for the switch */
  label?: string;

  /** Position of the label relative to the switch */
  labelPosition?: 'left' | 'right';

  /** Whether the switch is disabled */
  disabled?: boolean;

  /** Size of the switch */
  size?: 'sm' | 'md' | 'lg';

  // Enhanced props from SwitchStyled implementation

  /** Form field name */
  name?: string;

  /** Whether the field is required */
  required?: boolean;

  /** Whether to auto-focus the switch */
  autoFocus?: boolean;

  /** Value for value-based switching */
  value?: string | number;

  /** Enhanced value change handler */
  onValueChange?: (value: string | number, checked: boolean) => void;

  // Accessibility props

  /** ARIA label for accessibility */
  ariaLabel?: string;

  /** ARIA described by for accessibility */
  ariaDescribedBy?: string;
}

/**
 * Switch component state interface
 */
export interface ISwitchUnifiedState {
  /** Whether the switch is focused */
  isFocused?: boolean;

  /** Whether there's an error */
  hasError?: boolean;

  /** Error object if any */
  error?: Error | null;

  /** Additional error info */
  errorInfo?: any;
}

/**
 * Switch size configuration
 */
export interface SwitchSizeConfig {
  width: string;
  height: string;
}

/**
 * Switch style configuration
 */
export interface SwitchStyleConfig {
  container: string;
  input: string;
  slider: string;
  label: string;
  required: string;
}
