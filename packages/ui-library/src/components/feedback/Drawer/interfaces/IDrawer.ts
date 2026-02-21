/**
 * Drawer Component Interface
 * 
 * Defines the contract for the Drawer component with enterprise-grade
 * drawer functionality including slide-out panels, positioning, and
 * accessibility features.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { GenericWrapperWithRef } from '../../../types';

/**
 * Drawer component props interface
 */
export interface IDrawerProps extends Omit<GenericWrapperWithRef, 'style'> {
  /** Drawer visibility state */
  open?: boolean;
  /** Drawer title */
  title?: string;
  /** Drawer content */
  children?: ReactNode;
  /** Drawer width */
  width?: number | string;
  /** Drawer height */
  drawerHeight?: number | string;
  /** Drawer position */
  position?: 'left' | 'right' | 'top' | 'bottom';
  /** Drawer size variant */
  size?: 'small' | 'medium' | 'large' | 'fullscreen';
  /** Component CSS class */
  className?: string;
  /** Component style */
  style?: React.CSSProperties;
  /** Show close button */
  closable?: boolean;
  /** Show overlay */
  showOverlay?: boolean;
  /** Close on overlay click */
  closeOnOverlayClick?: boolean;
  /** Close on ESC key */
  closeOnEsc?: boolean;
  /** Mask closable (alias for closeOnOverlayClick) */
  maskClosable?: boolean;
  /** Custom z-index */
  zIndex?: number;
  /** Level (for nested drawers) */
  level?: number;
  /** Destroy on close */
  destroyOnClose?: boolean;
  /** Enable keyboard navigation */
  keyboard?: boolean;
  /** Focus trap */
  focusTrap?: boolean;
  /** Get container element */
  getContainer?: () => HTMLElement;
  /** Drawer placement */
  placement?: 'left' | 'right' | 'top' | 'bottom';
  /** Push content when opening */
  push?: boolean;
  /** Animation duration */
  duration?: number;
  /** Enable backdrop blur */
  backdropBlur?: boolean;
  /** Prevent body scroll when open */
  preventBodyScroll?: boolean;
  /** Custom overlay className */
  overlayClassName?: string;
  /** Custom drawer className */
  drawerClassName?: string;
  /** Custom header className */
  headerClassName?: string;
  /** Custom body className */
  bodyClassName?: string;
  /** Custom footer className */
  footerClassName?: string;
  /** Header content */
  header?: ReactNode;
  /** Footer content */
  footer?: ReactNode;
  /** Close handler */
  onClose?: () => void;
  /** Open handler */
  onOpen?: () => void;
  /** After open callback */
  afterOpen?: () => void;
  /** After close callback */
  afterClose?: () => void;
  /** Drawer click handler */
  onClick?: (event: React.MouseEvent) => void;
  /** Overlay click handler */
  onOverlayClick?: (event: React.MouseEvent) => void;
  /** ESC key handler */
  onEsc?: (event: KeyboardEvent) => void;
}
