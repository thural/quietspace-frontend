import * as React from 'react';
import { PureComponent } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Status Indicator Props
 */
export interface IStatusIndicatorProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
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

/**
 * Status Indicator Component State
 */
interface IStatusIndicatorState {
  visible: boolean;
  currentStatus: string;
}

/**
 * Status Indicator Component
 * 
 * Enterprise-grade status indicator with auto-hide functionality.
 * Follows atomic design principles as a focused atom component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class StatusIndicator extends PureComponent<IStatusIndicatorProps, IStatusIndicatorState> {
  private timeoutId: NodeJS.Timeout | null = null;

  static defaultProps: Partial<IStatusIndicatorProps> = {
    position: 'inline',
    size: 'md',
    variant: 'solid',
    duration: 0,
    testId: 'status-indicator'
  };

  constructor(props: IStatusIndicatorProps) {
    super(props);
    
    this.state = {
      visible: true,
      currentStatus: props.status
    };
  }

  /**
   * Component did update - handle status changes and auto-hide
   */
  public componentDidUpdate(prevProps: IStatusIndicatorProps): void {
    const { status, duration, onStatusChange } = this.props;
    
    if (prevProps.status !== status) {
      this.setState({ 
        visible: true, 
        currentStatus: status 
      });
      
      onStatusChange?.(status);
      
      // Handle auto-hide
      if (duration && duration > 0) {
        if (this.timeoutId) {
          clearTimeout(this.timeoutId);
        }
        
        this.timeoutId = setTimeout(() => {
          this.setState({ visible: false });
        }, duration);
      }
    }
  }

  /**
   * Component will unmount - cleanup timeout
   */
  public componentWillUnmount(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  /**
   * Get status color based on theme and status type
   */
  private getStatusColor = (): string => {
    const { theme, status } = this.props;
    
    const colorMap = {
      success: theme.colors.semantic.success,
      error: theme.colors.semantic.error,
      warning: theme.colors.semantic.warning,
      info: theme.colors.semantic.info,
      loading: theme.colors.text.secondary
    };
    
    return colorMap[status] || colorMap.info;
  };

  /**
   * Get status icon
   */
  private getStatusIcon = (): React.ReactNode => {
    const { icon, status } = this.props;
    
    if (icon) {
      return icon;
    }
    
    const iconMap = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
      loading: '⟳'
    };
    
    return iconMap[status] || iconMap.info;
  };

  /**
   * Get size styles
   */
  private getSizeStyles = (): string => {
    const { theme, size } = this.props;
    
    const sizeMap = {
      xs: css`
        font-size: ${theme.typography.fontSize.xs};
        padding: 2px 6px;
        border-radius: ${theme.radius.xs};
      `,
      sm: css`
        font-size: ${theme.typography.fontSize.sm};
        padding: 4px 8px;
        border-radius: ${theme.radius.sm};
      `,
      md: css`
        font-size: ${theme.typography.fontSize.md};
        padding: 6px 12px;
        border-radius: ${theme.radius.md};
      `,
      lg: css`
        font-size: ${theme.typography.fontSize.lg};
        padding: 8px 16px;
        border-radius: ${theme.radius.lg};
      `
    };
    
    return sizeMap[size || 'md'];
  };

  /**
   * Get variant styles
   */
  private getVariantStyles = (): string => {
    const { variant } = this.props;
    const statusColor = this.getStatusColor();
    
    const variantMap = {
      solid: css`
        background-color: ${statusColor};
        color: white;
        border: 1px solid ${statusColor};
      `,
      subtle: css`
        background-color: ${statusColor}20;
        color: ${statusColor};
        border: 1px solid ${statusColor}40;
      `,
      outline: css`
        background-color: transparent;
        color: ${statusColor};
        border: 1px solid ${statusColor};
      `
    };
    
    return variantMap[variant || 'solid'];
  };

  /**
   * Get position styles
   */
  private getPositionStyles = (): string => {
    const { position } = this.props;
    
    const positionMap = {
      inline: css`
        display: inline-flex;
        align-items: center;
        gap: 4px;
      `,
      overlay: css`
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 4px;
      `,
      absolute: css`
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 100;
        display: flex;
        align-items: center;
        gap: 4px;
      `
    };
    
    return positionMap[position || 'inline'];
  };

  /**
   * Main render method
   */
  public render(): React.ReactNode {
    const {
      text,
      className,
      testId,
      theme
    } = this.props;

    const { visible, currentStatus } = this.state;

    if (!visible) {
      return null;
    }

    const icon = this.getStatusIcon();
    const sizeStyles = this.getSizeStyles();
    const variantStyles = this.getVariantStyles();
    const positionStyles = this.getPositionStyles();

    // Add loading animation for loading status
    const loadingAnimation = currentStatus === 'loading' ? css`
      animation: spin 1s linear infinite;
    ` : '';

    return (
      <div
        className={css`
          ${sizeStyles}
          ${variantStyles}
          ${positionStyles}
          font-weight: ${theme.typography.fontWeight.medium};
          transition: all 0.2s ease;
          ${loadingAnimation}
          ${className || ''}
        `}
        data-testid={testId}
        role="status"
        aria-live="polite"
      >
        {icon && (
          <span className={css`display: inline-flex; align-items: center;`}>
            {icon}
          </span>
        )}
        
        {text && (
          <span>{text}</span>
        )}
        
        {/* Global animations */}
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }
}

export default StatusIndicator;
