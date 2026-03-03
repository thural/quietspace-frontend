export interface IStatusIndicatorProps {
  /** Theme tokens - required for enterprise consistency */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  
  /** Status type */
  status: 'success' | 'error' | 'loading' | 'warning' | 'info';
  
  /** Status icon */
  icon?: React.ReactNode;
  
  /** Status text */
  text?: string;
  
  /** Auto-hide duration in ms (0 to disable) */
  duration?: number;
  
  /** Position relative to parent */
  position?: 'inline' | 'overlay' | 'absolute';
  
  /** Size */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  
  /** Variant */
  variant?: 'solid' | 'subtle' | 'outline';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On status change callback */
  onStatusChange?: (status: string) => void;
}
