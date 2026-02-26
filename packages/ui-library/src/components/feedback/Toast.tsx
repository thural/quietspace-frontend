/**
 * Toast Component - Pure UI Component
 * 
 * A pure toast notification component that renders toast items without
 * internal state management. All business logic is handled by ToastContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';

/**
 * Toast item interface
 */
export interface IToastItem {
  /** Toast unique key */
  key: string;
  /** Toast type */
  type: 'success' | 'error' | 'warning' | 'info';
  /** Toast title */
  title?: string;
  /** Toast message */
  message: string;
  /** Toast duration in milliseconds */
  duration?: number;
  /** Show close button */
  closable?: boolean;
  /** Show progress bar */
  showProgress?: boolean;
  /** Toast icon */
  icon?: React.ReactNode;
  /** Custom render function */
  render?: (item: IToastItem) => React.ReactNode;
  /** Click handler */
  onClick?: (item: IToastItem) => void;
  /** Close handler */
  onClose?: (item: IToastItem) => void;
}

/**
 * Toast component props interface
 */
export interface IToastProps {
  /** Toast items */
  items?: IToastItem[];
  /** Container position */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  /** Maximum number of toasts to show */
  maxCount?: number;
  /** Toast size */
  size?: 'sm' | 'md' | 'lg';
  /** Show icons */
  showIcons?: boolean;
  /** Auto dismiss toasts */
  autoDismiss?: boolean;
  /** Default duration for auto dismiss */
  defaultDuration?: number;
  /** Pause on hover */
  pauseOnHover?: boolean;
  /** Enable sounds */
  enableSounds?: boolean;
  /** Additional CSS class name */
  className?: string;
  /** Style object */
  style?: React.CSSProperties;
  /** Test ID for testing */
  testId?: string;
  
  // Container-managed props
  /** Paused items set */
  pausedItems?: Set<string>;
  /** Add toast handler */
  onAddToast?: (item: IToastItem) => void;
  /** Remove toast handler */
  onRemoveToast?: (key: string) => void;
  /** Clear all toasts handler */
  onClearToasts?: () => void;
  /** Toast click handler */
  onToastClick?: (item: IToastItem) => void;
  /** Toast close handler */
  onToastClose?: (item: IToastItem, event: React.MouseEvent) => void;
  /** Mouse enter handler */
  onMouseEnter?: (item: IToastItem) => void;
  /** Mouse leave handler */
  onMouseLeave?: (item: IToastItem) => void;
}

/**
 * Pure Toast Component
 * 
 * Renders toast notifications without internal state management.
 * All business logic is handled by ToastContainer.
 */
class Toast extends PureComponent<IToastProps> {
  
  static defaultProps: Partial<IToastProps> = {
    items: [],
    position: 'top-right',
    maxCount: 5,
    size: 'md',
    showIcons: true,
    autoDismiss: true,
    defaultDuration: 5000,
    pauseOnHover: true,
    enableSounds: false,
    className: '',
    testId: 'toast',
    pausedItems: new Set(),
  };

  private containerRef: RefObject<HTMLDivElement | null>;

  constructor(props: IToastProps) {
    super(props);
    this.containerRef = createRef();
  }

  /**
   * Get toast icon
   */
  private getToastIcon = (type: string) => {
    const icons: Record<string, string> = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
    };
    
    return icons[type] || 'ℹ';
  };

  /**
   * Render toast item
   */
  private renderToast = (item: IToastItem) => {
    const { size, showIcons, pausedItems, onToastClick, onToastClose, onMouseEnter, onMouseLeave } = this.props;
    const isPaused = pausedItems?.has(item.key) || false;

    // Custom render function
    if (item.render) {
      return (
        <div key={item.key} className={`toast toast-${item.type} toast-${size}`}>
          {item.render(item)}
        </div>
      );
    }

    // Default rendering
    return (
      <div
        key={item.key}
        className={`toast toast-${item.type} toast-${size} ${isPaused ? 'toast-paused' : ''}`}
        onClick={() => onToastClick?.(item)}
        onMouseEnter={() => onMouseEnter?.(item)}
        onMouseLeave={() => onMouseLeave?.(item)}
      >
        <div className="toast-content">
          {showIcons && (
            <div className="toast-icon">
              {item.icon || this.getToastIcon(item.type)}
            </div>
          )}
          
          <div className="toast-body">
            {item.title && (
              <div className="toast-title">{item.title}</div>
            )}
            <div className="toast-message">{item.message}</div>
          </div>
          
          {item.closable && (
            <button
              className="toast-close"
              onClick={(e) => onToastClose?.(item, e)}
              aria-label="Close notification"
            >
              ×
            </button>
          )}
        </div>
        
        {item.showProgress && (
          <div className="toast-progress">
            <div className="toast-progress-bar" />
          </div>
        )}
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      position,
      className,
      style,
      testId,
      items,
    } = this.props;

    const positionClasses: Record<string, string> = {
      'top-right': 'toast-container-top-right',
      'top-left': 'toast-container-top-left',
      'bottom-right': 'toast-container-bottom-right',
      'bottom-left': 'toast-container-bottom-left',
      'top-center': 'toast-container-top-center',
      'bottom-center': 'toast-container-bottom-center',
    };

    return (
      <div
        ref={this.containerRef}
        className={`toast-container ${positionClasses[position || 'top-right']} ${className || ''}`}
        style={style}
        data-testid={testId}
        aria-live="polite"
        aria-atomic="true"
      >
        {items?.map(item => this.renderToast(item))}
      </div>
    );
  }
}

export default Toast;
