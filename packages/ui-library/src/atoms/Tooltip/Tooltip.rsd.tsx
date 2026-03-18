/**
 * Tooltip RSD Implementation
 *
 * RSD version of Tooltip component using React Strict DOM with css.create styling.
 * Maintains same interface as atomic Tooltip for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseTooltipProps } from './interfaces/ITooltip.base';
import { tooltipStyles } from './Tooltip.rsd.styles';

/**
 * RSD Tooltip Component Props - Same as atomic for compatibility
 */
export interface ITooltipRsdProps extends IBaseTooltipProps {
  // Inherits ALL functionality from IBaseTooltipProps
  // Additional RSD-specific props if needed
}

/**
 * RSD Tooltip Component State
 */
export interface ITooltipRsdState extends IBaseComponentState {
  /** Whether tooltip is currently visible */
  isVisible?: boolean;

  /** Whether tooltip is currently hovered */
  isHovered?: boolean;

  /** Whether tooltip is currently focused */
  isFocused?: boolean;

  /** Current tooltip position */
  position?: { x: number; y: number };
}

/**
 * RSD Tooltip Component
 * 
 * Multiplatform tooltip utility using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Tooltip extends BaseClassComponent<ITooltipRsdProps, ITooltipRsdState> {
  static displayName = 'Tooltip';

  private tooltipRef = React.createRef<HTMLDivElement>();
  private triggerRef = React.createRef<HTMLDivElement>();
  private timeoutId: number | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): ITooltipRsdState {
    return {
      mounted: false,
      isVisible: false,
      isHovered: false,
      isFocused: false,
      position: { x: 0, y: 0 },
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Component did mount - setup event listeners
   */
  public componentDidMount(): void {
    this.setupEventListeners();
  }

  /**
   * Component will unmount - cleanup event listeners
   */
  public componentWillUnmount(): void {
    this.cleanupEventListeners();
    this.clearTimeout();
  }

  /**
   * Setup event listeners for tooltip interactions
   */
  private setupEventListeners = (): void => {
    const trigger = this.triggerRef.current;
    if (!trigger) return;

    // Handle different trigger types
    const { trigger: triggerType = 'hover' } = this.props;

    switch (triggerType) {
      case 'hover':
        trigger.addEventListener('mouseenter', this.handleMouseEnter);
        trigger.addEventListener('mouseleave', this.handleMouseLeave);
        break;
      case 'click':
        trigger.addEventListener('click', this.handleClick);
        break;
      case 'focus':
        trigger.addEventListener('focus', this.handleFocus);
        trigger.addEventListener('blur', this.handleBlur);
        break;
      case 'context-menu':
        trigger.addEventListener('contextmenu', this.handleContextMenu);
        break;
    }
  };

  /**
   * Cleanup event listeners
   */
  private cleanupEventListeners = (): void => {
    const trigger = this.triggerRef.current;
    if (!trigger) return;

    const { trigger: triggerType = 'hover' } = this.props;

    switch (triggerType) {
      case 'hover':
        trigger.removeEventListener('mouseenter', this.handleMouseEnter);
        trigger.removeEventListener('mouseleave', this.handleMouseLeave);
        break;
      case 'click':
        trigger.removeEventListener('click', this.handleClick);
        break;
      case 'focus':
        trigger.removeEventListener('focus', this.handleFocus);
        trigger.removeEventListener('blur', this.handleBlur);
        break;
      case 'context-menu':
        trigger.removeEventListener('contextmenu', this.handleContextMenu);
        break;
    }
  };

  /**
   * Clear timeout
   */
  private clearTimeout = (): void => {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: MouseEvent): void => {
    const { disabled, mouseEnterDelay = 0, trigger = 'hover' } = this.props;

    if (disabled || trigger !== 'hover') return;

    this.clearTimeout();
    this.timeoutId = window.setTimeout(() => {
      this.setState({ isVisible: true, isHovered: true });
      this.updatePosition(event);
    }, mouseEnterDelay);
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { mouseLeaveDelay = 0, trigger = 'hover' } = this.props;

    if (trigger !== 'hover') return;

    this.clearTimeout();
    this.timeoutId = window.setTimeout(() => {
      this.setState({ isVisible: false, isHovered: false });
    }, mouseLeaveDelay);
  };

  /**
   * Handle click
   */
  private handleClick = (event: MouseEvent): void => {
    const { disabled, trigger = 'click' } = this.props;

    if (disabled || trigger !== 'click') return;

    event.preventDefault();
    this.setState(prevState => ({
      isVisible: !prevState.isVisible,
      position: { x: event.clientX, y: event.clientY }
    }));
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: FocusEvent): void => {
    const { disabled, trigger = 'focus' } = this.props;

    if (disabled || trigger !== 'focus') return;

    this.setState({ isVisible: true, isFocused: true });
    this.updatePosition(event as any);
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { trigger = 'focus' } = this.props;

    if (trigger !== 'focus') return;

    this.setState({ isVisible: false, isFocused: false });
  };

  /**
   * Handle context menu
   */
  private handleContextMenu = (event: MouseEvent): void => {
    const { disabled, trigger = 'context-menu' } = this.props;

    if (disabled || trigger !== 'context-menu') return;

    event.preventDefault();
    this.setState({
      isVisible: true,
      position: { x: event.clientX, y: event.clientY }
    });
  };

  /**
   * Update tooltip position
   */
  private updatePosition = (event: MouseEvent | any): void => {
    const { placement = 'top', offset = [0, 0] } = this.props;
    const [xOffset, yOffset] = offset;

    let x = event.clientX || 0;
    let y = event.clientY || 0;

    // Adjust position based on placement
    switch (placement) {
      case 'top':
        y -= yOffset;
        break;
      case 'bottom':
        y += yOffset;
        break;
      case 'left':
        x -= xOffset;
        break;
      case 'right':
        x += xOffset;
        break;
    }

    this.setState({ position: { x, y } });
  };

  /**
   * Get tooltip placement styles
   */
  private getPlacementStyles = () => {
    const { placement = 'top', offset = [0, 0] } = this.props;
    const [xOffset, yOffset] = offset;
    const { position } = this.state;

    const baseStyles: any = {
      position: 'absolute',
      zIndex: this.props.zIndex || 1000,
    };

    if (position) {
      baseStyles.left = position.x + xOffset;
      baseStyles.top = position.y + yOffset;
    }

    return baseStyles;
  };

  /**
   * Get tooltip arrow styles
   */
  private getArrowStyles = () => {
    const { arrow = true, placement = 'top' } = this.props;

    if (!arrow) return {};

    const arrowScale = typeof arrow === 'object' ? arrow.scale || 1 : 1;
    const arrowOffset = typeof arrow === 'object' ? arrow.offset || 0 : 0;

    return {
      transform: `scale(${arrowScale})`,
      [placement]: arrowOffset,
    };
  };

  /**
   * Get tooltip content styles
   */
  private getContentStyles = () => {
    const { variant = 'default', size = 'md' } = this.props;

    // Get base content style based on variant
    const getBaseStyle = () => {
      switch (variant) {
        case 'primary':
          return tooltipStyles.tooltipContentPrimary;
        case 'secondary':
          return tooltipStyles.tooltipContentSecondary;
        case 'success':
          return tooltipStyles.tooltipContentSuccess;
        case 'warning':
          return tooltipStyles.tooltipContentWarning;
        case 'error':
          return tooltipStyles.tooltipContentError;
        case 'info':
          return tooltipStyles.tooltipContentInfo;
        default:
          return tooltipStyles.tooltipContentDefault;
      }
    };

    // Get size style
    const getSizeStyle = () => {
      switch (size) {
        case 'xs':
          return tooltipStyles.tooltipContentXs;
        case 'sm':
          return tooltipStyles.tooltipContentSm;
        case 'lg':
          return tooltipStyles.tooltipContentLg;
        case 'xl':
          return tooltipStyles.tooltipContentXl;
        default:
          return tooltipStyles.tooltipContentMd;
      }
    };

    return {
      ...getBaseStyle(),
      ...getSizeStyle(),
    };
  };

  /**
   * Get tooltip arrow styles
   */
  private getArrowElementStyles = () => {
    const { placement = 'top', variant = 'default' } = this.props;

    // Get base arrow style
    const getBaseArrowStyle = () => {
      return tooltipStyles.tooltipArrowDefault;
    };

    // Get placement style
    const getPlacementStyle = () => {
      switch (placement) {
        case 'top':
        case 'top-left':
        case 'top-right':
          return tooltipStyles.tooltipArrowTop;
        case 'bottom':
        case 'bottom-left':
        case 'bottom-right':
          return tooltipStyles.tooltipArrowBottom;
        case 'left':
        case 'left-top':
        case 'left-bottom':
          return tooltipStyles.tooltipArrowLeft;
        case 'right':
        case 'right-top':
        case 'right-bottom':
          return tooltipStyles.tooltipArrowRight;
        default:
          return tooltipStyles.tooltipArrowTop;
      }
    };

    // Get variant color style
    const getVariantStyle = () => {
      switch (variant) {
        case 'primary':
          return tooltipStyles.tooltipArrowPrimary;
        case 'secondary':
          return tooltipStyles.tooltipArrowSecondary;
        case 'success':
          return tooltipStyles.tooltipArrowSuccess;
        case 'warning':
          return tooltipStyles.tooltipArrowWarning;
        case 'error':
          return tooltipStyles.tooltipArrowError;
        case 'info':
          return tooltipStyles.tooltipArrowInfo;
        default:
          return {};
      }
    };

    return {
      ...getBaseArrowStyle(),
      ...getPlacementStyle(),
      ...getVariantStyle(),
    };
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ITooltipRsdState> {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * Error boundary catch
   */
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      hasError: true,
      error,
      errorInfo,
    });
  }

  /**
   * Render tooltip content
   */
  private renderTooltipContent = (): React.ReactNode => {
    const { title } = this.props;

    if (!title) return null;

    const contentStyles = this.getContentStyles();

    return (
      <div style={contentStyles}>
        {title}
      </div>
    );
  };

  /**
   * Render tooltip arrow
   */
  private renderArrow = (): React.ReactNode => {
    const { arrow = true } = this.props;

    if (!arrow) return null;

    const arrowStyles = this.getArrowElementStyles();

    return (
      <div style={arrowStyles}>
        <div style={{ width: 0, height: 0 }} />
      </div>
    );
  };

  /**
   * Render tooltip popup
   */
  private renderPopup = (): React.ReactNode => {
    const { visible = false, destroyTooltipOnHide = false } = this.props;
    const { isVisible } = this.state;

    const shouldShow = visible !== undefined ? visible : isVisible;

    if (!shouldShow && destroyTooltipOnHide) return null;

    const placementStyles = this.getPlacementStyles();
    const popupStyles = {
      ...tooltipStyles.tooltipPopup,
      ...(shouldShow && tooltipStyles.tooltipVisible),
      ...placementStyles,
    };

    return (
      <div style={popupStyles}>
        {this.renderArrow()}
        {this.renderTooltipContent()}
      </div>
    );
  };

  /**
   * Get ARIA props for accessibility
   */
  private getAriaProps = () => {
    const { title } = this.props;
    const { isVisible } = this.state;

    return {
      'aria-describedby': isVisible ? 'tooltip-content' : undefined,
      'aria-label': typeof title === 'string' ? title : undefined,
    };
  };

  /**
   * Render tooltip content following base class component patterns
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      placement = 'top',
      variant = 'default',
      size = 'md',
      visible = false,
      disabled = false,
      className,
      testId,
      style,
      theme,
    } = this.props;

    const { isVisible, isHovered, isFocused } = this.state;

    // Build tooltip styles
    const containerStyles: any = {
      position: 'relative',
      display: 'inline-block',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style,
    };

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    // Error boundary fallback
    if (this.state.hasError) {
      return (
        <div
          className={combinedClassName}
          data-testid={testId || 'tooltip-error'}
          style={containerStyles}
          role="alert"
          aria-live="polite"
        >
          <h3>Tooltip Error</h3>
          <p>Tooltip encountered an error. Please check console for details.</p>
        </div>
      );
    }

    const shouldShow = visible !== undefined ? visible : isVisible;

    return (
      <div
        ref={this.triggerRef}
        className={combinedClassName}
        data-testid={testId || 'tooltip'}
        data-placement={placement}
        data-variant={variant}
        data-size={size}
        data-visible={shouldShow}
        data-disabled={disabled}
        data-hovered={isHovered}
        data-focused={isFocused}
        style={containerStyles}
        {...this.getAriaProps()}
      >
        {children}
        {this.renderPopup()}
      </div>
    );
  }
}

export default Tooltip;
