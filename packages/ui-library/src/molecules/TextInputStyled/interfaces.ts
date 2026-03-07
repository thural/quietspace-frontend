/**
 * Base component props interface
 */
import type { ThemeTokens } from '@quiet-space/core-theming';

export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * TextInputStyled Props Interface
 */
export interface ITextInputStyledProps extends BaseComponentProps {
  /** Input field name */
  name: string;
  /** Input field value */
  value: string | number;
  /** Change handler function */
  handleChange: (value: string | number) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Maximum length */
  maxLength?: string;
  /** Minimum length */
  minLength?: string;
  /** Whether field is hidden */
  hidden?: boolean;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Whether field has error */
  error?: boolean;
  /** Whether field should be styled */
  isStyled?: boolean;
}

/**
 * TextInputStyled State Interface
 */
export interface ITextInputStyledState {
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
