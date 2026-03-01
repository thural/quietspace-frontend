import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * PinInput component props interface
 */
export interface IPinInputProps {
  /** Theme tokens object */
  theme: ThemeTokens;
  /** Component variant */
  variant?: ComponentVariant;
  /** Component size */
  size?: ComponentSize;
  /** Number of PIN digits */
  length?: number;
  /** Input type (number, text, password) */
  type?: 'number' | 'text' | 'password';
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is required */
  required?: boolean;
  /** Whether input has error */
  error?: boolean;
  /** Error message */
  errorMessage?: string;
  /** Custom CSS class */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Component ID */
  id?: string | number;
  /** Custom styles */
  style?: React.CSSProperties;
  /** Callback when PIN changes */
  onChange?: (pin: string) => void;
  /** Callback when PIN is complete */
  onComplete?: (pin: string) => void;
  /** Auto-focus first input */
  autoFocus?: boolean;
  /** Mask input characters */
  mask?: boolean;
}

/**
 * PinInput component state interface
 */
export interface IPinInputState {
  /** Array of PIN values */
  pinValues: string[];
  /** Whether component has error */
  hasError: boolean;
  /** Error object */
  error: Error | null;
  /** Whether component is mounted */
  mounted: boolean;
}
