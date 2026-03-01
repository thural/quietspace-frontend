import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * InputBoxStyled component props interface
 */
export interface IInputBoxStyledProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;

  /** Input box variant */
  variant?: ComponentVariant | 'default';

  /** Input box size */
  size?: ComponentSize;

  /** Input box label */
  label?: string;

  /** Input box placeholder */
  placeholder?: string;

  /** Input box value */
  value?: string;

  /** Whether input is disabled */
  disabled?: boolean;

  /** Whether input is required */
  required?: boolean;

  /** Input type */
  type?: string;

  /** Input name */
  name?: string;

  /** Input ID */
  id?: string;

  /** Auto complete setting */
  autoComplete?: string;

  /** Max length */
  maxLength?: number;

  /** Min length */
  minLength?: number;

  /** Input pattern */
  pattern?: string;

  /** Input ref */
  inputRef?: React.Ref<HTMLInputElement>;

  /** Error state */
  error?: string | Error | { message?: string };

  /** Helper text */
  helperText?: string;

  /** Custom input render */
  inputRender?: (props: any) => ReactNode;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;

  /** Custom inline styles */
  style?: React.CSSProperties;

  /** Child elements to render inside input box */
  children?: ReactNode;

  /** Focus event handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Blur event handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Change event handler */
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * InputBoxStyled component state interface
 */
export interface IInputBoxStyledState {
  /** Component focused state */
  isFocused: boolean;

  /** Component has error state */
  hasError: boolean;

  /** Error message */
  errorMessage: string;
}
