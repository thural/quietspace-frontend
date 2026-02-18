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
 * Modal action button interface
 */
export interface IModalAction {
  /** Unique key for the action */
  key: string;
  /** Button label */
  label: string;
  /** Action handler */
  onClick: () => void;
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  /** Whether action is disabled */
  disabled?: boolean;
  /** Button icon */
  icon?: ReactNode;
}

/**
 * Modal Component Props Interface
 */
export interface IModalProps extends BaseComponentProps {
  /** Modal title */
  title?: string;
  /** Modal content */
  children: ReactNode;
  /** Modal footer content */
  footer?: ReactNode;
  /** Modal actions */
  actions?: IModalAction[];
  /** Whether modal is open */
  open: boolean;
  /** Modal close handler */
  onClose: () => void;
  /** Modal size */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Whether modal can be closed by clicking outside */
  closeOnOutsideClick?: boolean;
  /** Whether modal can be closed by pressing Escape */
  closeOnEscape?: boolean;
  /** Whether to show close button */
  showCloseButton?: boolean;
  /** Whether modal is centered */
  centered?: boolean;
  /** Whether to show backdrop */
  showBackdrop?: boolean;
  /** Backdrop blur amount */
  backdropBlur?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * Modal Component State Interface
 */
export interface IModalState {
  /** Whether modal is animating */
  isAnimating: boolean;
  /** Current animation state */
  animationState: 'entering' | 'entered' | 'exiting' | 'exited';
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
