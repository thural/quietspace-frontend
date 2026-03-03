export interface ILoadingButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  
  /** Button content */
  children?: React.ReactNode;
  
  /** Button icon */
  icon?: React.ReactNode;
  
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
  successIcon?: React.ReactNode;
  
  /** Success text */
  successText?: string;
  
  /** Error state */
  error?: boolean;
  
  /** Error icon */
  errorIcon?: React.ReactNode;
  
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
