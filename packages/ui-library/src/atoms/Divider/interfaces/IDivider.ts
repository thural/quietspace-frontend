import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Divider Props Interface
 */
export interface IDividerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Divider orientation */
  orientation?: 'horizontal' | 'vertical';
  
  /** Divider variant */
  variant?: 'solid' | 'dashed' | 'dotted' | 'double';
  
  /** Divider thickness */
  thickness?: number;
  
  /** Divider length */
  length?: string | number;
  
  /** Divider color */
  color?: string;
  
  /** Show label/text */
  label?: string;
  
  /** Label position */
  labelPosition?: 'center' | 'left' | 'right' | 'top' | 'bottom';
  
  /** Label spacing */
  labelSpacing?: string | number;
  
  /** Divider size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Is decorative only */
  decorative?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

/**
 * Divider State Interface
 */
export interface IDividerState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
