import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Textarea Props Interface
 */
export interface ITextareaProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Input value */
  value?: string;
  
  /** Default value */
  defaultValue?: string;
  
  /** Input placeholder */
  placeholder?: string;
  
  /** Input is disabled */
  disabled?: boolean;
  
  /** Input is read-only */
  readonly?: boolean;
  
  /** Input is required */
  required?: boolean;
  
  /** Input name */
  name?: string;
  
  /** Input ID */
  id?: string;
  
  /** Minimum rows */
  minRows?: number;
  
  /** Maximum rows */
  maxRows?: number;
  
  /** Auto-resize */
  autoResize?: boolean;
  
  /** Show character count */
  showCount?: boolean;
  
  /** Maximum characters */
  maxLength?: number;
  
  /** Minimum characters */
  minLength?: number;
  
  /** Textarea size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Textarea variant */
  variant?: 'default' | 'filled' | 'unstyled';
  
  /** Textarea state */
  state?: 'default' | 'success' | 'warning' | 'error';
  
  /** Resize option */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On change handler */
  onChange?: (value: string, event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
  
  /** On key press handler */
  onKeyPress?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  
  /** On input handler */
  onInput?: (value: string, event: React.FormEvent<HTMLTextAreaElement>) => void;
  
  /** Validation function */
  validate?: (value: string) => string | null;
}

/**
 * Textarea State Interface
 */
export interface ITextareaState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
