import { ReactNode } from 'react';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: any;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Card Component Props Interface
 */
export interface ICardProps extends BaseComponentProps {
  /** Card title */
  title?: string;
  /** Card subtitle */
  subtitle?: string;
  /** Card content */
  children?: ReactNode;
  /** Card footer content */
  footer?: ReactNode;
  /** Card image */
  image?: string;
  /** Card variant */
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  /** Card padding */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Whether card is interactive */
  interactive?: boolean;
  /** Whether to show shadow */
  shadow?: boolean;
  /** Border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  /** Click handler */
  onClick?: (event?: React.MouseEvent) => void;
  /** Loading state */
  loading?: boolean;
  /** Error state */
  error?: string;
  /** Loading message */
  loadingMessage?: string;
}

/**
 * Card Component State Interface
 */
export interface ICardState {
  /** Whether card is hovered */
  isHovered: boolean;
  /** Whether card is focused */
  isFocused: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
