/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBadgeProps, IBadgeState } from './interfaces/IBadge';
import {
  createBadgeStyles,
  createContainerStyles,
  createResponsiveStyles,
  createBadgeAnimations
} from './styles/Badge.styles';

/**
 * Badge Component
 * 
 * Enterprise-grade badge component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Badge extends React.PureComponent<IBadgeProps, IBadgeState> {
  static defaultProps: Partial<IBadgeProps> = {
    variant: 'default',
    size: 'md',
    shape: 'rounded',
    dot: false,
    showOverflow: true,
    maxCount: 99,
    showZero: false,
    clickable: false,
    disabled: false,
    showIcon: false,
    positioned: false,
    position: 'top-right',
    ariaLive: 'polite'
  };

  constructor(props: IBadgeProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      isHovered: false,
      isActive: false,
      displayCount: this.calculateDisplayCount(props.count, props.maxCount, props.showOverflow)
    };
  }

  /**
   * Component did mount - set up badge
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IBadgeProps): void {
    const { count, maxCount, showOverflow } = this.props;

    if (
      prevProps.count !== count ||
      prevProps.maxCount !== maxCount ||
      prevProps.showOverflow !== showOverflow
    ) {
      this.setState({
        displayCount: this.calculateDisplayCount(count, maxCount, showOverflow)
      });
    }
  }

  /**
   * Component will unmount - clean up badge
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Calculate display count with overflow handling
   */
  private calculateDisplayCount = (
    count: number | undefined,
    maxCount: number | undefined,
    showOverflow: boolean | undefined
  ): number => {
    if (count === undefined || count === 0) return 0;
    
    if (showOverflow && maxCount && count > maxCount) {
      return maxCount;
    }
    
    return count;
  };

  /**
   * Handle badge click
   */
  private handleBadgeClick = (): void => {
    const { onClick, disabled } = this.props;

    if (!disabled && onClick) {
      onClick();
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (): void => {
    this.setState({ isActive: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (): void => {
    this.setState({ isActive: false });
  };

  /**
   * Render badge content
   */
  private renderBadgeContent = (): ReactNode => {
    const { children, dot, showIcon, icon } = this.props;
    const { displayCount } = this.state;

    if (dot) {
      return null; // Dot badges don't show content
    }

    if (showIcon && icon) {
      return (
        <div className="badge-content">
          <span className="badge-icon">{icon}</span>
        </div>
      );
    }

    if (children) {
      return (
        <div className="badge-content">
          <span className="badge-text">{children}</span>
        </div>
      );
    }

    if (displayCount > 0) {
      return (
        <div className="badge-content">
          <span className="badge-text">{displayCount}</span>
        </div>
      );
    }

    return null;
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Badge Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      children,
      variant = 'default',
      size = 'md',
      shape = 'rounded',
      dot = false,
      count,
      showOverflow = true,
      maxCount = 99,
      showZero = false,
      clickable = false,
      disabled = false,
      showIcon = false,
      icon,
      positioned = false,
      position = 'top-right',
      offset,
      backgroundColor,
      textColor,
      borderColor,
      borderWidth,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaValueText,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isHovered, isActive, displayCount } = this.state;

    if (!isMounted) {
      return null;
    }

    // Don't render if count is 0 and showZero is false
    if (count === 0 && !showZero && !children && !dot) {
      return null;
    }

    const badgeStyles = createBadgeStyles(theme, {
      variant,
      size,
      shape,
      dot,
      clickable,
      disabled,
      positioned,
      showIcon
    });
    const containerStyles = createContainerStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createBadgeAnimations();

    const positionStyles = offset ? css`
      transform: ${position === 'top-right' ? 
        `translate(${offset.x || 50}%, ${offset.y || -50}%)` :
        position === 'top-left' ?
        `translate(${offset.x || -50}%, ${offset.y || -50}%)` :
        position === 'bottom-right' ?
        `translate(${offset.x || 50}%, ${offset.y || 50}%)` :
        `translate(${offset.x || -50}%, ${offset.y || 50}%)`
      };
    ` : '';

    return (
      <div className={css`${containerStyles} ${responsiveStyles} ${animations}`}>
        <div
          id={id}
          className={css`
            badge
            ${badgeStyles}
            ${className || ''}
            ${positionStyles}
          `}
          data-testid={testId}
          data-position={positioned ? position : undefined}
          role="status"
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-valuetext={ariaValueText || (displayCount > 0 ? `${displayCount}` : undefined)}
          aria-live={ariaLive}
          onClick={this.handleBadgeClick}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          onMouseDown={this.handleMouseDown}
          onMouseUp={this.handleMouseUp}
          style={{
            backgroundColor: backgroundColor || undefined,
            color: textColor || undefined,
            borderColor: borderColor || undefined,
            borderWidth: borderWidth !== undefined ? `${borderWidth}px` : undefined
          }}
        >
          {this.renderBadgeContent()}
        </div>
      </div>
    );
  }
}

export default Badge;
