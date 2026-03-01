/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITooltipProps, ITooltipState, TooltipPosition } from './interfaces/ITooltip';
import {
  createTooltipStyles,
  createTooltipPositioning,
  createResponsiveStyles,
  createTooltipAnimations
} from './styles/Tooltip.styles';

/**
 * Tooltip Component
 * 
 * Enterprise-grade tooltip component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Tooltip extends React.PureComponent<ITooltipProps, ITooltipState> {
  static defaultProps: Partial<ITooltipProps> = {
    variant: 'default',
    size: 'md',
    position: 'top',
    trigger: 'hover',
    disabled: false,
    delay: 0,
    hideDelay: 0,
    showArrow: true,
    arrowSize: 6,
    offset: 8,
    zIndex: 1000,
    followCursor: false,
    allowHTML: false,
    interactive: false,
    placement: 'absolute',
    flip: true,
    preventOverflow: true,
    ariaLive: 'polite'
  };

  private tooltipRef = React.createRef<HTMLDivElement>();
  private triggerRef = React.createRef<HTMLElement>();
  private showTimeout: NodeJS.Timeout | null = null;
  private hideTimeout: NodeJS.Timeout | null = null;

  constructor(props: ITooltipProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      isVisible: false,
      isHovered: false,
      isFocused: false,
      currentPosition: props.position || 'top',
      coordinates: { x: 0, y: 0 },
      internalVisible: props.visible || props.defaultVisible || false
    };
  }

  /**
   * Component did mount - set up tooltip
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleGlobalKeyDown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ITooltipProps): void {
    const { visible } = this.props;
    const { internalVisible } = this.state;

    if (prevProps.visible !== visible && visible !== undefined) {
      this.setState({ internalVisible: visible });
    }
  }

  /**
   * Component will unmount - clean up tooltip
   */
  public override componentWillUnmount(): void {
    this.clearTimeouts();
    document.removeEventListener('keydown', this.handleGlobalKeyDown);
  }

  /**
   * Clear all timeouts
   */
  private clearTimeouts = (): void => {
    if (this.showTimeout) {
      clearTimeout(this.showTimeout);
      this.showTimeout = null;
    }
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  };

  /**
   * Handle global key down
   */
  private handleGlobalKeyDown = (event: KeyboardEvent): void => {
    const { trigger } = this.props;
    const { isVisible } = this.state;

    if (isVisible && event.key === 'Escape') {
      this.hideTooltip();
    }
  };

  /**
   * Show tooltip
   */
  private showTooltip = (): void => {
    const { disabled, delay, onOpen, onChange } = this.props;

    if (disabled) return;

    this.clearTimeouts();

    if (delay > 0) {
      this.showTimeout = setTimeout(() => {
        this.setState({ internalVisible: true });
        onOpen?.();
        onChange?.(true);
      }, delay);
    } else {
      this.setState({ internalVisible: true });
      onOpen?.();
      onChange?.(true);
    }
  };

  /**
   * Hide tooltip
   */
  private hideTooltip = (): void => {
    const { hideDelay, onClose, onChange } = this.props;

    this.clearTimeouts();

    if (hideDelay > 0) {
      this.hideTimeout = setTimeout(() => {
        this.setState({ internalVisible: false });
        onClose?.();
        onChange?.(false);
      }, hideDelay);
    } else {
      this.setState({ internalVisible: false });
      onClose?.();
      onChange?.(false);
    }
  };

  /**
   * Toggle tooltip
   */
  private toggleTooltip = (): void => {
    const { internalVisible } = this.state;

    if (internalVisible) {
      this.hideTooltip();
    } else {
      this.showTooltip();
    }
  };

  /**
   * Handle trigger mouse enter
   */
  private handleTriggerMouseEnter = (): void => {
    const { trigger } = this.props;

    if (trigger === 'hover') {
      this.setState({ isHovered: true });
      this.showTooltip();
    }
  };

  /**
   * Handle trigger mouse leave
   */
  private handleTriggerMouseLeave = (): void => {
    const { trigger, interactive } = this.props;
    const { isHovered, isFocused } = this.state;

    if (trigger === 'hover') {
      this.setState({ isHovered: false });
      
      // Don't hide if tooltip is interactive and user might be moving to it
      if (!interactive || (!isHovered && !isFocused)) {
        this.hideTooltip();
      }
    }
  };

  /**
   * Handle trigger focus
   */
  private handleTriggerFocus = (): void => {
    const { trigger } = this.props;

    if (trigger === 'focus' || trigger === 'hover') {
      this.setState({ isFocused: true });
      this.showTooltip();
    }
  };

  /**
   * Handle trigger blur
   */
  private handleTriggerBlur = (): void => {
    const { trigger, interactive } = this.props;
    const { isHovered, isFocused } = this.state;

    if (trigger === 'focus' || trigger === 'hover') {
      this.setState({ isFocused: false });
      
      // Don't hide if tooltip is interactive and user might be moving to it
      if (!interactive || (!isHovered && !isFocused)) {
        this.hideTooltip();
      }
    }
  };

  /**
   * Handle trigger click
   */
  private handleTriggerClick = (): void => {
    const { trigger } = this.props;

    if (trigger === 'click') {
      this.toggleTooltip();
    }
  };

  /**
   * Handle tooltip mouse enter
   */
  private handleTooltipMouseEnter = (): void => {
    const { interactive } = this.props;

    if (interactive) {
      this.setState({ isHovered: true });
    }
  };

  /**
   * Handle tooltip mouse leave
   */
  private handleTooltipMouseLeave = (): void => {
    const { interactive } = this.props;
    const { isFocused } = this.state;

    if (interactive) {
      this.setState({ isHovered: false });
      
      if (!isFocused) {
        this.hideTooltip();
      }
    }
  };

  /**
   * Calculate tooltip position
   */
  private calculatePosition = (): { position: TooltipPosition; coordinates: { x: number; y: number } } => {
    const { position: preferredPosition, flip, preventOverflow, boundary } = this.props;
    const triggerElement = this.triggerRef.current;
    const tooltipElement = this.tooltipRef.current;

    if (!triggerElement || !tooltipElement) {
      return {
        position: preferredPosition || 'top',
        coordinates: { x: 0, y: 0 }
      };
    }

    const triggerRect = triggerElement.getBoundingClientRect();
    const tooltipRect = tooltipElement.getBoundingClientRect();
    const offset = this.props.offset || 8;

    // Simple positioning logic - can be enhanced with more sophisticated calculations
    let position = preferredPosition || 'top';
    let x = 0;
    let y = 0;

    switch (position) {
      case 'top':
        x = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
        y = triggerRect.top - tooltipRect.height - offset;
        break;
      case 'bottom':
        x = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
        y = triggerRect.bottom + offset;
        break;
      case 'left':
        x = triggerRect.left - tooltipRect.width - offset;
        y = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
        break;
      case 'right':
        x = triggerRect.right + offset;
        y = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
        break;
      case 'top-left':
        x = triggerRect.left;
        y = triggerRect.top - tooltipRect.height - offset;
        break;
      case 'top-right':
        x = triggerRect.right - tooltipRect.width;
        y = triggerRect.top - tooltipRect.height - offset;
        break;
      case 'bottom-left':
        x = triggerRect.left;
        y = triggerRect.bottom + offset;
        break;
      case 'bottom-right':
        x = triggerRect.right - tooltipRect.width;
        y = triggerRect.bottom + offset;
        break;
    }

    return {
      position,
      coordinates: { x, y }
    };
  };

  /**
   * Render tooltip content
   */
  private renderTooltipContent = (): ReactNode => {
    const { content, contentRender, allowHTML } = this.props;
    const { internalVisible } = this.state;

    if (contentRender) {
      return contentRender(internalVisible);
    }

    if (allowHTML) {
      return <div dangerouslySetInnerHTML={{ __html: String(content) }} />;
    }

    return content;
  };

  /**
   * Render tooltip arrow
   */
  private renderTooltipArrow = (): ReactNode => {
    const { showArrow, arrowRender, arrowSize } = this.props;
    const { currentPosition } = this.state;

    if (!showArrow) return null;

    if (arrowRender) {
      return arrowRender(currentPosition);
    }

    const arrowClass = `tooltip-arrow tooltip-arrow-${currentPosition}`;
    return <div className={arrowClass} style={{ width: 0, height: 0, border: `${arrowSize || 6}px solid transparent` }} />;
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
          🚨 Tooltip Error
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
      content,
      variant = 'default',
      size = 'md',
      position = 'top',
      trigger = 'hover',
      disabled = false,
      visible,
      maxWidth,
      maxHeight,
      showArrow = true,
      arrowSize = 6,
      offset = 8,
      zIndex = 1000,
      interactive = false,
      placement = 'absolute',
      children,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, internalVisible } = this.state;

    if (!isMounted) {
      return null;
    }

    const isVisible = visible !== undefined ? visible : internalVisible;
    const { coordinates, currentPosition } = this.calculatePosition();

    const tooltipStyles = createTooltipStyles(theme, {
      variant,
      size,
      position: currentPosition,
      visible: isVisible,
      interactive,
      showArrow,
      arrowSize
    });
    const positioningStyles = createTooltipPositioning(theme, currentPosition, offset);
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createTooltipAnimations();

    const triggerProps = {
      ref: this.triggerRef,
      onMouseEnter: this.handleTriggerMouseEnter,
      onMouseLeave: this.handleTriggerMouseLeave,
      onFocus: this.handleTriggerFocus,
      onBlur: this.handleTriggerBlur,
      onClick: this.handleTriggerClick,
      'aria-describedby': isVisible ? id : undefined,
      'aria-label': ariaLabel
    };

    return (
      <div className={css`${responsiveStyles} ${animations}`}>
        {React.cloneElement(
          this.props.triggerElement || (children as React.ReactElement),
          triggerProps
        )}
        
        {isVisible && (
          <div
            ref={this.tooltipRef}
            className={css`${tooltipStyles} ${positioningStyles} ${className || ''}`}
            style={{
              left: coordinates.x,
              top: coordinates.y,
              zIndex,
              maxWidth: maxWidth || undefined,
              maxHeight: maxHeight || undefined
            }}
            role="tooltip"
            aria-live={ariaLive}
            data-testid={testId}
            id={id}
            onMouseEnter={this.handleTooltipMouseEnter}
            onMouseLeave={this.handleTooltipMouseLeave}
          >
            <div className="tooltip-content">
              {this.renderTooltipContent()}
            </div>
            {this.renderTooltipArrow()}
          </div>
        )}
      </div>
    );
  }
}

export default Tooltip;
