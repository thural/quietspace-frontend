/**
 * InputStyled Component Interfaces
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * InputStyled component props interface
 */
export interface IInputStyledProps {
  /** Theme tokens */
  theme?: ThemeTokens;
  
  /** Whether component is styled */
  isStyled?: boolean;
  
  /** Input variant */
  variant?: 'default' | 'outlined' | 'filled';
  
  /** Input size */
  size?: ComponentSize;
  
  /** Whether input is disabled */
  disabled?: boolean;
  
  /** Whether input has error */
  error?: boolean;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Helper text */
  helperText?: string;
  
  /** Error text */
  errorText?: string;
  
  /** Additional className */
  className?: string;
  
  /** Test ID */
  testId?: string;
  
  /** Forwarded ref */
  forwardedRef?: React.Ref<HTMLInputElement>;
  
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}
