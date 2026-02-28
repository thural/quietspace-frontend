/**
 * Composed Toast Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (ToastItem, Text, Button)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import ToastItem from '../toast/ToastItem';
import Button from '../Button/Button.unified';

/**
 * Toast type options
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Toast position options
 */
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Toast item interface
 */
export interface IToastItem {
  /** Toast unique key */
  key: string;
  /** Toast type */
  type: ToastType;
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
  icon?: ReactNode;
  /** Custom render function */
  render?: (item: IToastItem) => React.ReactNode;
  /** Click handler */
  onClick?: (item: IToastItem) => void;
  /** Close handler */
  onClose?: (item: IToastItem) => void;
}

/**
 * Composed Toast component props interface
 */
export interface IComposedToastProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Toast items */
  items?: IToastItem[];

  /** Container position */
  position?: ToastPosition;

  /** Maximum number of toasts to show */
  maxCount?: number;

  /** Toast size */
  size?: ComponentSize;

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

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Add toast handler */
  onAdd?: (item: IToastItem) => void;

  /** Remove toast handler */
  onRemove?: (key: string) => void;

  /** Clear all handler */
  onClear?: () => void;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed Toast Component State
 */
interface IComposedToastState {
  /** Toast items */
  items: IToastItem[];
}

/**
 * Composed Toast Component - Forward Ref Wrapper
 */
const ComposedToast = forwardRef<HTMLDivElement, IComposedToastProps>(
  (props, ref) => {
    return <ComposedToastComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed Toast Component Class
 * 
 * Demonstrates atomic composition by using smaller ToastItem, Text, and Button
 * components instead of implementing everything in one large component.
 */
class ComposedToastComponent extends PureComponent<IComposedToastProps, IComposedToastState> {
  static displayName = 'ComposedToast';

  static defaultProps: Partial<IComposedToastProps> = {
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
    testId: 'composed-toast'
  };

  constructor(props: IComposedToastProps) {
    super(props);

    this.state = {
      items: props.items || []
    };
  }

  /**
   * Add toast item
   */
  private addToast = (item: IToastItem): void => {
    const maxCount = this.props.maxCount || 5;
    const newItems = [...this.state.items, item];

    // Keep only the most recent items up to maxCount
    const trimmedItems = newItems.slice(-maxCount);

    this.setState({ items: trimmedItems });
    this.props.onAdd?.(item);

    // Auto dismiss if enabled
    if (this.props.autoDismiss && item.duration !== 0) {
      setTimeout(() => {
        this.removeToast(item.key);
      }, item.duration || this.props.defaultDuration);
    }
  };

  /**
   * Remove toast item
   */
  private removeToast = (key: string): void => {
    this.setState(prevState => ({
      items: prevState.items.filter(item => item.key !== key)
    }));
    this.props.onRemove?.(key);
  };

  /**
   * Clear all toasts
   */
  private clearAll = (): void => {
    this.setState({ items: [] });
    this.props.onClear?.();
  };

  /**
   * Get container styles based on position
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, position = 'top-right' } = this.props;

    const baseStyles: React.CSSProperties = {
      position: 'fixed',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing?.sm || '8px',
      padding: theme.spacing?.md || '16px',
      maxWidth: '400px',
      minWidth: '300px'
    };

    // Position-specific styles
    switch (position) {
      case 'top-right':
        return {
          ...baseStyles,
          top: theme.spacing?.lg || '24px',
          right: theme.spacing?.lg || '24px'
        };
      case 'top-left':
        return {
          ...baseStyles,
          top: theme.spacing?.lg || '24px',
          left: theme.spacing?.lg || '24px'
        };
      case 'bottom-right':
        return {
          ...baseStyles,
          bottom: theme.spacing?.lg || '24px',
          right: theme.spacing?.lg || '24px'
        };
      case 'bottom-left':
        return {
          ...baseStyles,
          bottom: theme.spacing?.lg || '24px',
          left: theme.spacing?.lg || '24px'
        };
      case 'top-center':
        return {
          ...baseStyles,
          top: theme.spacing?.lg || '24px',
          left: '50%',
          transform: 'translateX(-50%)'
        };
      case 'bottom-center':
        return {
          ...baseStyles,
          bottom: theme.spacing?.lg || '24px',
          left: '50%',
          transform: 'translateX(-50%)'
        };
      default:
        return baseStyles;
    }
  };

  /**
   * Get toast item styles based on type
   */
  private getToastTypeStyles = (type: ToastType): React.CSSProperties => {
    const { theme } = this.props;

    switch (type) {
      case 'success':
        return {
          backgroundColor: '#28a745',
          color: '#ffffff',
          border: '1px solid #1e7e34'
        };
      case 'error':
        return {
          backgroundColor: '#dc3545',
          color: '#ffffff',
          border: '1px solid #bd2130'
        };
      case 'warning':
        return {
          backgroundColor: '#ffc107',
          color: '#000000',
          border: '1px solid #d39e00'
        };
      case 'info':
      default:
        return {
          backgroundColor: '#17a2b8',
          color: '#ffffff',
          border: '1px solid #138496'
        };
    }
  };

  /**
   * Render toast item using ToastItem atom
   */
  private renderToastItem = (item: IToastItem): ReactNode => {
    const { theme, showIcons = true } = this.props;

    return (
      <ToastItem
        key={item.key}
        type={item.type}
        title={item.title}
        message={item.message}
        duration={item.duration}
        closable={item.closable}
        showProgress={item.showProgress}
        icon={item.icon}
        onClick={() => {
          item.onClick?.(item);
        }}
        onClose={() => {
          this.removeToast(item.key);
        }}
        theme={theme}
      />
    );
  };

  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      className = '',
      testId = 'composed-toast',
      forwardedRef,
      theme
    } = this.props;

    const { items } = this.state;

    return (
      <div
        ref={forwardedRef}
        className={cx('composed-toast', className)}
        style={this.getContainerStyles()}
        data-testid={testId}
      >
        {/* Render toast items using ToastItem atoms */}
        {items.map(item => this.renderToastItem(item))}

        {/* Clear all button (only show if there are items) */}
        {items.length > 0 && (
          <div style={{
            marginTop: theme.spacing?.md || '16px',
            textAlign: 'center'
          }}>
            <Button
              variant="primary"
              size="sm"
              onClick={this.clearAll}
              theme={theme}
            >
              Clear All
            </Button>
          </div>
        )}
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedToast.displayName = 'ComposedToast';

export default ComposedToast;
export { ComposedToastComponent as Toast };
