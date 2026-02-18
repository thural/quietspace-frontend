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
 * InputBoxStyled component props interface
 */
export interface IInputBoxStyledProps extends BaseComponentProps {
  /** Child elements to render inside the box */
  children?: ReactNode;
}

/**
 * InputBoxStyled component state interface
 */
export interface IInputBoxStyledState {
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
