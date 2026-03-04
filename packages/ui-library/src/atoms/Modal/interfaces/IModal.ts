/**
 * Modal Component Interface
 * 
 * Defines the contract for Modal component with enterprise-grade
 * functionality including overlay, backdrop, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { BaseComponentProps } from '../../../types';
import type { ReactNode } from 'react';

/**
 * Modal component props interface
 */
export interface IModalProps extends BaseComponentProps {
  /** Whether modal is open */
  isOpen: boolean;
  /** Modal title */
  title?: ReactNode;
  /** Modal content */
  children?: ReactNode;
  /** Modal size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Whether to show close button */
  showCloseButton?: boolean;
  /** Close button handler */
  onClose?: () => void;
  /** Whether to show backdrop */
  showBackdrop?: boolean;
  /** Click outside to close */
  closeOnOutsideClick?: boolean;
  /** Escape key to close */
  closeOnEscape?: boolean;
  /** Custom modal className */
  modalClassName?: string;
  /** Custom backdrop className */
  backdropClassName?: string;
}
