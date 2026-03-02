/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { IBadgeProps, IBadgeState, BadgeVariant, BadgeShape } from './interfaces/IBadge';
import {
  createBadgeStyles,
  createInteractiveBadgeStyles,
  createDotBadgeStyles,
  createCountBadgeStyles,
  createOverlayBadgeStyles,
  createResponsiveStyles,
  createUnifiedBadgeStyles
} from './styles/Badge.styles';

/**
 * Badge Component
 * 
 * Enterprise-grade badge component with variants, sizes, and shapes.
 * Follows class-based architecture with proper error boundaries
 * and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Badge extends PureComponent<IBadgeProps, IBadgeState> {
  static defaultProps: Partial<IBadgeProps> = {
    variant: 'default',
    size: 'md',
    shape: 'rounded',
    interactive: false,
    disabled: false,
    visible: true,
    position: 'top-right',
    dot: false,
    count: false,
    countValue: 0,
    maxCount: 99,
    showZero: false,
    leftSection: undefined,
    rightSection: undefined,
    accessibility: {},
    renderProps: {}
  };

  constructor(props: IBadgeProps) {
    super(props);
    this.state = {
      isMounted: false,
      interactionState: {
        isHovered: false,
        isFocused: false,
        isActive: false,
      },
      animationState: {
        isAnimating: false,
        animationType: null,
      },
    };
  }

  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  public override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Badge caught an error:', error, errorInfo);
  }

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (): void => {
    this.setState(prevState => ({
      interactionState: {
        ...prevState.interactionState,
        isHovered: true,
      },
    }));
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (): void => {
    this.setState(prevState => ({
      interactionState: {
        ...prevState.interactionState,
        isHovered: false,
      },
    }));
  };

  /**
   * Handle focus event
   */
  private handleFocus = (): void => {
    this.setState(prevState => ({
      interactionState: {
        ...prevState.interactionState,
        isFocused: true,
      },
    }));
  };

  /**
   * Handle blur event
   */
  private handleBlur = (): void => {
    this.setState(prevState => ({
      interactionState: {
        ...prevState.interactionState,
        isFocused: false,
      },
    }));
  };

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (): void => {
    this.setState(prevState => ({
      interactionState: {
        ...prevState.interactionState,
        isActive: true,
      },
    }));
  };

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (): void => {
    this.setState(prevState => ({
      interactionState: {
        ...prevState.interactionState,
        isActive: false,
      },
    }));
  };

  /**
   * Handle click event
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    if (this.props.onClick) {
      this.props.onClick(event);
    }
  };

  /**
   * Render badge content
   */
  private renderContent = (): ReactNode => {
    const { children, dot, count, countValue, maxCount, showZero } = this.props;

    // Render dot badge
    if (dot) {
      return null; // Dot is rendered as styling, not content
    }

    // Render count badge
    if (count && typeof countValue === 'number') {
      const displayCount = countValue > (maxCount || 99) ? `${maxCount || 99}+` : countValue;

      // Don't render if count is 0 and showZero is false
      if (countValue === 0 && !showZero) {
        return null;
      }

      return displayCount;
    }

    // Render default content
    return children;
  };

  /**
   * Get CSS classes for the badge
   */
  private getBadgeClasses = (): string => {
    const {
      theme,
      children,
      variant = 'default',
      size = 'md',
      shape = 'rounded',
      interactive = false,
      disabled = false,
      visible = true,
      position,
      dot = false,
      count = false,
      countValue = 0,
      maxCount = 99,
      showZero = false,
      leftSection,
      rightSection,
      className,
      testId,
      id,
      accessibility = {},
      renderProps = {},
      onClick
    } = this.props;

    const { interactionState, animationState } = this.state;

    const unifiedStyles = createUnifiedBadgeStyles(this.props.theme, {
      variant,
      size,
      shape,
      interactive,
      disabled,
      visible,
      position,
      dot,
      count,
      countValue,
      maxCount,
      showZero
    });

    const stateClasses = css`
      ${disabled ? 'disabled' : ''};
      ${!visible ? 'hidden' : ''};
      ${interactionState.isHovered ? 'hover' : ''};
      ${interactionState.isFocused ? 'focused' : ''};
      ${interactionState.isActive ? 'active' : ''};
      ${animationState.isAnimating ? `animating-${animationState.animationType}` : ''};
    `;

    const responsiveClasses = createResponsiveStyles(this.props.theme);

    return css`
      ${unifiedStyles};
      ${stateClasses};
      ${responsiveClasses};
      ${className || ''};
    `;
  };

  /**
   * Get accessibility attributes
   */
  private getAccessibilityProps = () => {
    const { accessibility, interactive, dot, count, countValue } = this.props;

    const ariaProps: Record<string, any> = {};

    // Base accessibility props
    if (accessibility) {
      Object.assign(ariaProps, accessibility);
    }

    // Interactive badge accessibility
    if (interactive) {
      ariaProps.role = accessibility?.role || 'button';
      ariaProps.tabIndex = 0;
    }

    // Dot badge accessibility
    if (dot) {
      ariaProps.role = 'status';
      ariaProps['aria-label'] = accessibility?.['aria-label'] || 'Status indicator';
    }

    // Count badge accessibility
    if (count && typeof countValue === 'number') {
      ariaProps.role = 'status';
      ariaProps['aria-label'] = accessibility?.['aria-label'] || `${countValue} notifications`;
    }

    return ariaProps;
  };

  public override render(): ReactNode {
    const { visible = true, testId, id, style } = this.props;

    // Don't render if not visible
    if (!visible) {
      return null;
    }

    const badgeClasses = this.getBadgeClasses();
    const accessibilityProps = this.getAccessibilityProps();
    const content = this.renderContent();

    return (
      <div
        id={id}
        className={badgeClasses}
        style={style}
        test-id={testId}
        {...accessibilityProps}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onClick={this.handleClick}
      >
        {content}
      </div>
    );
  }
}

export default Badge;
