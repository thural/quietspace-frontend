/**
 * Unified Toast Component - Consolidated Implementation
 * 
 * Consolidates all toast implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Toast.tsx (components/feedback/Toast) - Pure component implementation
 * - Toast.tsx (components/feedback/Toast/Toast) - Stateful implementation with enhanced features
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, createRef } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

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
 * Enhanced Toast component props interface
 * Consolidated from all implementations
 */
export interface IToastProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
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

  /** Ref for component */
  ref?: RefObject<HTMLDivElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Add toast handler */
  onAdd?: (item: IToastItem) => void;

  /** Remove toast handler */
  onRemove?: (key: string) => void;

  /** Clear all toasts handler */
  onClear?: () => void;

  /** Toast click handler */
  onClick?: (item: IToastItem) => void;

  /** Focus handlers */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Toast component state interface
 */
export interface IToastState {
  /** Toast items */
  items: IToastItem[];

  /** Paused items set */
  pausedItems: Set<string>;

  /** Whether component has error */
  hasError: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Toast Component - Forward Ref Wrapper
 */
const UnifiedToast = React.forwardRef<HTMLDivElement, IToastProps>(
  (
    {
      items = [],
      position = 'top-right',
      maxCount = 5,
      size = 'md',
      showIcons = true,
      autoDismiss = true,
      defaultDuration = 5000,
      pauseOnHover = true,
      enableSounds = false,
      className = '',
      testId = 'toast',
      onAdd,
      onRemove,
      onClear,
      onClick,
      onFocus,
      onBlur,
      ariaLabel,
      ariaDescribedBy,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <ToastComponent
        ref={ref as any}
        items={items}
        position={position as ToastPosition}
        maxCount={maxCount}
        size={size as ComponentSize}
        showIcons={showIcons}
        autoDismiss={autoDismiss}
        defaultDuration={defaultDuration}
        pauseOnHover={pauseOnHover}
        enableSounds={enableSounds}
        className={className}
        testId={testId}
        onAdd={onAdd}
        onRemove={onRemove}
        onClear={onClear}
        onClick={onClick}
        onFocus={onFocus}
        onBlur={onBlur}
        ariaLabel={ariaLabel}
        ariaDescribedBy={ariaDescribedBy}
        theme={theme}
        {...rest}
      />
    );
  }
);

/**
 * Unified Toast Component Class
 * 
 * Enterprise-grade toast component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class ToastComponent extends PureComponent<IToastProps, IToastState> {
  private containerRef = createRef<HTMLDivElement>();
  private timeouts: Map<string, NodeJS.Timeout> = new Map();

  static displayName = 'Toast';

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
    testId: 'toast'
  };

  constructor(props: IToastProps) {
    super(props);

    this.state = {
      items: props.items || [],
      pausedItems: new Set(),
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  componentDidMount(): void {
    this.validateProps();

    // Schedule dismiss for existing items
    if (this.props.autoDismiss) {
      this.state.items.forEach(item => {
        this.scheduleDismiss(item);
      });
    }
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IToastProps): void {
    // Handle new items
    const newItems = this.props.items?.filter(item =>
      !prevProps.items?.some(prevItem => prevItem.key === item.key)
    ) || [];

    newItems.forEach(item => {
      this.addToast(item);
    });
  }

  /**
   * Component will unmount lifecycle
   */
  componentWillUnmount(): void {
    // Clear all timeouts
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.timeouts.clear();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Toast component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Toast component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '20px'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Add toast item
   * @param {IToastItem} item - Toast item to add
   */
  private addToast = (item: IToastItem): void => {
    const { maxCount, onAdd } = this.props;

    this.setState(prevState => {
      const newItems = [...prevState.items];

      // Remove oldest item if max count exceeded
      const maxCountValue = maxCount || 5;
      if (newItems.length >= maxCountValue) {
        newItems.shift();
      }

      newItems.push(item);

      return { items: newItems };
    }, () => {
      if (onAdd) {
        onAdd(item);
      }

      // Auto-dismiss if enabled
      if (this.props.autoDismiss) {
        this.scheduleDismiss(item);
      }
    });
  };

  /**
   * Remove toast item
   * @param {string} key - Toast key to remove
   */
  private removeToast = (key: string): void => {
    const { onRemove } = this.props;

    this.setState(prevState => ({
      items: prevState.items.filter(item => item.key !== key)
    }), () => {
      // Clear timeout
      if (this.timeouts.has(key)) {
        clearTimeout(this.timeouts.get(key));
        this.timeouts.delete(key);
      }

      if (onRemove) {
        onRemove(key);
      }
    });
  };

  /**
   * Clear all toasts
   */
  private clearToasts = (): void => {
    const { onClear } = this.props;

    // Clear all timeouts
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.timeouts.clear();

    this.setState({ items: [] }, () => {
      if (onClear) {
        onClear();
      }
    });
  };

  /**
   * Schedule toast dismissal
   * @param {IToastItem} item - Toast item to schedule dismissal for
   */
  private scheduleDismiss = (item: IToastItem): void => {
    const duration = item.duration || this.props.defaultDuration || 5000;

    const timeout = setTimeout(() => {
      this.removeToast(item.key);
    }, duration);

    this.timeouts.set(item.key, timeout);
  };

  /**
   * Handle toast click
   * @param {IToastItem} item - Toast item
   */
  private handleToastClick = (item: IToastItem): void => {
    const { onClick } = this.props;

    if (onClick) {
      onClick(item);
    }

    if (item.onClick) {
      item.onClick(item);
    }
  };

  /**
   * Handle toast close
   * @param {IToastItem} item - Toast item
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleToastClose = (item: IToastItem, event: React.MouseEvent): void => {
    event.stopPropagation();
    this.removeToast(item.key);

    if (item.onClose) {
      item.onClose(item);
    }
  };

  /**
   * Handle mouse enter
   * @param {IToastItem} item - Toast item
   */
  private handleMouseEnter = (item: IToastItem): void => {
    if (this.props.pauseOnHover) {
      this.setState(prevState => ({
        pausedItems: new Set(Array.from(prevState.pausedItems).concat([item.key]))
      }));

      // Pause timeout
      if (this.timeouts.has(item.key)) {
        clearTimeout(this.timeouts.get(item.key));
        this.timeouts.delete(item.key);
      }
    }
  };

  /**
   * Handle mouse leave
   * @param {IToastItem} item - Toast item
   */
  private handleMouseLeave = (item: IToastItem): void => {
    if (this.props.pauseOnHover) {
      this.setState(prevState => {
        const newPausedItems = new Set(prevState.pausedItems);
        newPausedItems.delete(item.key);
        return { pausedItems: newPausedItems };
      }, () => {
        // Resume timeout if not paused
        if (!this.state.pausedItems.has(item.key) && this.props.autoDismiss) {
          this.scheduleDismiss(item);
        }
      });
    }
  };

  /**
   * Get toast icon
   * @param {ToastType} type - Toast type
   * @returns {string} Toast icon
   */
  private getToastIcon = (type: ToastType): string => {
    const icons: Record<ToastType, string> = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    return icons[type] || 'ℹ';
  };

  /**
   * Gets container styles
   * @returns {string} CSS styles for container
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { position = 'top-right' } = this.props;

    const positionMap: Record<ToastPosition, string> = {
      'top-right': css`
        top: ${theme.spacing.lg};
        right: ${theme.spacing.lg};
      `,
      'top-left': css`
        top: ${theme.spacing.lg};
        left: ${theme.spacing.lg};
      `,
      'bottom-right': css`
        bottom: ${theme.spacing.lg};
        right: ${theme.spacing.lg};
      `,
      'bottom-left': css`
        bottom: ${theme.spacing.lg};
        left: ${theme.spacing.lg};
      `,
      'top-center': css`
        top: ${theme.spacing.lg};
        left: 50%;
        transform: translateX(-50%);
      `,
      'bottom-center': css`
        bottom: ${theme.spacing.lg};
        left: 50%;
        transform: translateX(-50%);
      `
    };

    return css`
      position: fixed;
      z-index: 999;
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
      pointer-events: none;
      
      ${positionMap[position]}
      
      /* Responsive design */
      @media (max-width: 768px) {
        left: ${theme.spacing.md};
        right: ${theme.spacing.md};
        transform: none;
      }
    `;
  };

  /**
   * Gets toast item styles
   * @param {ToastType} type - Toast type
   * @returns {string} CSS styles for toast item
   */
  private getToastItemStyles = (type: ToastType): string => {
    const theme = this.getTheme();
    const { size = 'md' } = this.props;

    const typeMap: Record<ToastType, string> = {
      success: css`
        background-color: ${theme.colors.semantic.success};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.semantic.success};
      `,
      error: css`
        background-color: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.semantic.error};
      `,
      warning: css`
        background-color: ${theme.colors.semantic.warning};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.semantic.warning};
      `,
      info: css`
        background-color: ${theme.colors.semantic.info};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.semantic.info};
      `
    };

    return css`
      display: flex;
      align-items: flex-start;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
      border: 1px solid;
      border-radius: ${theme.radius.md};
      box-shadow: ${theme.shadows.md};
      font-size: ${this.getSizeValue(size)};
      line-height: ${theme.typography.lineHeight.normal};
      pointer-events: auto;
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      ${typeMap[type]}
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: ${theme.shadows.lg};
      }
      
      /* Animation */
      animation: slideIn ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
  };

  /**
   * Gets content styles
   * @returns {string} CSS styles for content
   */
  private getContentStyles = (): string => {
    const theme = this.getTheme();

    return css`
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
    `;
  };

  /**
   * Gets icon styles
   * @returns {string} CSS styles for icon
   */
  private getIconStyles = (): string => {
    const theme = this.getTheme();

    return css`
      flex-shrink: 0;
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.bold};
      margin-top: 2px;
    `;
  };

  /**
   * Gets title styles
   * @returns {string} CSS styles for title
   */
  private getTitleStyles = (): string => {
    const theme = this.getTheme();

    return css`
      font-weight: ${theme.typography.fontWeight.semibold};
      margin: 0;
    `;
  };

  /**
   * Gets message styles
   * @returns {string} CSS styles for message
   */
  private getMessageStyles = (): string => {
    const theme = this.getTheme();

    return css`
      margin: 0;
      opacity: 0.9;
    `;
  };

  /**
   * Gets close button styles
   * @returns {string} CSS styles for close button
   */
  private getCloseButtonStyles = (): string => {
    const theme = this.getTheme();

    return css`
      flex-shrink: 0;
      background: none;
      border: none;
      color: currentColor;
      font-size: ${theme.typography.fontSize.lg};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      opacity: 0.7;
      transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      &:hover {
        opacity: 1;
      }
    `;
  };

  /**
   * Gets progress styles
   * @returns {string} CSS styles for progress
   */
  private getProgressStyles = (): string => {
    const theme = this.getTheme();

    return css`
      position: relative;
      height: 3px;
      background-color: rgba(255, 255, 255, 0.3);
      border-radius: ${theme.radius.full};
      margin-top: ${theme.spacing.sm};
      overflow: hidden;
    `;
  };

  /**
   * Gets progress fill styles
   * @param {number} duration - Duration for animation
   * @returns {string} CSS styles for progress fill
   */
  private getProgressFillStyles = (duration: number): string => {
    const theme = this.getTheme();

    return css`
      height: 100%;
      background-color: rgba(255, 255, 255, 0.8);
      border-radius: ${theme.radius.full};
      animation: progress ${duration}ms linear;
      
      @keyframes progress {
        from {
          width: 100%;
        }
        to {
          width: 0%;
        }
      }
    `;
  };

  /**
   * Renders toast item
   * @param {IToastItem} item - Toast item to render
   * @returns {ReactNode} Rendered toast item
   */
  private renderToast = (item: IToastItem): ReactNode => {
    const { showIcons } = this.props;
    const { pausedItems } = this.state;
    const isPaused = pausedItems.has(item.key);

    // Custom render function
    if (item.render) {
      return (
        <div key={item.key} className={this.getToastItemStyles(item.type)}>
          {item.render(item)}
        </div>
      );
    }

    // Default rendering
    return (
      <div
        key={item.key}
        className={this.getToastItemStyles(item.type)}
        onClick={() => this.handleToastClick(item)}
        onMouseEnter={() => this.handleMouseEnter(item)}
        onMouseLeave={() => this.handleMouseLeave(item)}
      >
        <div className={this.getContentStyles()}>
          {showIcons && (
            <div className={this.getIconStyles()}>
              {item.icon || this.getToastIcon(item.type)}
            </div>
          )}

          <div>
            {item.title && (
              <div className={this.getTitleStyles()}>{item.title}</div>
            )}
            <div className={this.getMessageStyles()}>{item.message}</div>
          </div>

          {item.closable && (
            <button
              className={this.getCloseButtonStyles()}
              onClick={(e) => this.handleToastClose(item, e)}
              aria-label="Close notification"
            >
              ×
            </button>
          )}
        </div>

        {item.showProgress && (
          <div className={this.getProgressStyles()}>
            <div
              className={this.getProgressFillStyles(item.duration || this.props.defaultDuration || 5000)}
            />
          </div>
        )}
      </div>
    );
  };

  /**
   * Public API methods
   */
  success = (message: string, options?: Partial<IToastItem>): void => {
    this.addToast({
      key: Date.now().toString(),
      type: 'success',
      message,
      ...options,
    });
  };

  error = (message: string, options?: Partial<IToastItem>): void => {
    this.addToast({
      key: Date.now().toString(),
      type: 'error',
      message,
      duration: 8000, // Longer duration for errors
      ...options,
    });
  };

  warning = (message: string, options?: Partial<IToastItem>): void => {
    this.addToast({
      key: Date.now().toString(),
      type: 'warning',
      message,
      ...options,
    });
  };

  info = (message: string, options?: Partial<IToastItem>): void => {
    this.addToast({
      key: Date.now().toString(),
      type: 'info',
      message,
      ...options,
    });
  };

  clear = (): void => {
    this.clearToasts();
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered toast element
   */
  render(): React.ReactNode {
    const {
      className = '',
      testId = 'toast',
      onFocus,
      onBlur,
      ariaLabel,
      theme,
      onClick, // Filter out custom onClick to avoid conflict with HTML div onClick
      ...rest
    } = this.props;

    // Get theme for styling
    const toastTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      containerStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={this.containerRef}
        className={combinedClassName}
        data-testid={testId}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-label={ariaLabel}
        aria-live="polite"
        aria-atomic="true"
        {...rest}
      >
        {this.state.items.map(item => this.renderToast(item))}
      </div>
    );
  }
}

// Set display names for debugging
UnifiedToast.displayName = 'Toast';
ToastComponent.displayName = 'Toast';

export default UnifiedToast;
export { UnifiedToast as Toast };
