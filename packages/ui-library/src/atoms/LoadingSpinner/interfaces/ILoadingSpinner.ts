export interface ILoadingSpinnerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  
  /** Spinner type */
  type?: 'default' | 'dots' | 'pulse' | 'bounce';
  
  /** Spinner size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  
  /** Spinner color */
  color?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Animation duration in ms */
  duration?: number;
}
