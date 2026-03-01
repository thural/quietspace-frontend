/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IRatingProps, IRatingState, RatingIcon } from './interfaces/IRating';
import {
  createRatingStyles,
  createResponsiveStyles,
  createRatingAnimations
} from './styles/Rating.styles';

/**
 * Rating Component
 * 
 * Enterprise-grade rating component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Rating extends React.PureComponent<IRatingProps, IRatingState> {
  static defaultProps: Partial<IRatingProps> = {
    defaultValue: 0,
    max: 5,
    variant: 'default',
    size: 'md',
    precision: 1,
    icon: 'star',
    disabled: false,
    readonly: false,
    showValue: false,
    showCount: false,
    count: 0,
    allowHover: true,
    allowClear: false,
    ariaLive: 'polite'
  };

  constructor(props: IRatingProps) {
    super(props);

    this.state = {
      isMounted: false,
      value: props.value || props.defaultValue || 0,
      hoverValue: 0,
      isHovered: false
    };
  }

  /**
   * Component did mount - set up rating
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IRatingProps): void {
    const { value } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value && value !== undefined) {
      this.setState({ value });
    }
  }

  /**
   * Component will unmount - clean up rating
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Get default icon for icon type
   */
  private getDefaultIcon = (iconType: RatingIcon): string => {
    const iconMap: Record<RatingIcon, string> = {
      star: '★',
      heart: '♥',
      'thumbs-up': '👍',
      diamond: '◆',
      custom: '★'
    };
    return iconMap[iconType] || '★';
  };

  /**
   * Handle star click
   */
  private handleStarClick = (value: number, index: number): void => {
    const { disabled, readonly, onChange, onStarClick, allowClear } = this.props;
    const { value: currentValue } = this.state;

    if (disabled || readonly) return;

    // Handle clear functionality
    if (allowClear && currentValue === value) {
      this.setState({ value: 0 });
      onChange?.(0);
      onStarClick?.(0, index);
      return;
    }

    this.setState({ value });
    onChange?.(value);
    onStarClick?.(value, index);
  };

  /**
   * Handle star hover
   */
  private handleStarHover = (value: number): void => {
    const { disabled, readonly, allowHover, onHoverChange } = this.props;

    if (disabled || readonly || !allowHover) return;

    this.setState({
      hoverValue: value,
      isHovered: true
    });
    onHoverChange?.(value);
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { onHoverChange } = this.props;

    this.setState({
      hoverValue: 0,
      isHovered: false
    });
    onHoverChange?.(0);
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { disabled, readonly, onClear, onChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ value: 0 });
    onChange?.(0);
    onClear?.();
  };

  /**
   * Get icon content
   */
  private getIconContent = (filled: boolean, halfFilled: boolean): ReactNode => {
    const { filledIcon, emptyIcon, halfIcon, icon } = this.props;

    if (halfFilled && halfIcon) {
      return halfIcon;
    }

    if (filled && filledIcon) {
      return filledIcon;
    }

    if (!filled && emptyIcon) {
      return emptyIcon;
    }

    return this.getDefaultIcon(icon || 'star');
  };

  /**
   * Render star
   */
  private renderStar = (index: number): ReactNode => {
    const { disabled, readonly, starRender, icon, max = 5, precision } = this.props;
    const { value, hoverValue, isHovered } = this.state;

    const starValue = index + 1;
    const displayValue = isHovered ? hoverValue : value;
    const filled = displayValue >= starValue;
    const halfFilled = precision === 0.5 && displayValue >= starValue - 0.5 && displayValue < starValue;

    if (starRender) {
      return starRender(filled || halfFilled, starValue, index);
    }

    return (
      <span
        key={starValue}
        className={`rating-star ${filled ? 'filled' : ''} ${halfFilled ? 'half-filled' : ''}`}
        onClick={() => this.handleStarClick(starValue, index)}
        onMouseEnter={() => this.handleStarHover(starValue)}
        aria-disabled={disabled}
        aria-label={`Rate ${starValue} star${starValue !== 1 ? 's' : ''}`}
        data-icon={icon}
      >
        {this.getIconContent(filled, halfFilled)}
      </span>
    );
  };

  /**
   * Render stars
   */
  private renderStars = (): ReactNode => {
    const { max = 5 } = this.props;

    return (
      <div className="rating-stars">
        {Array.from({ length: max }, (_, index) => this.renderStar(index))}
      </div>
    );
  };

  /**
   * Render value
   */
  private renderValue = (): ReactNode => {
    const { showValue, valueRender, precision } = this.props;
    const { value } = this.state;

    if (!showValue) return null;

    const displayValue = precision === 0.5 ? value.toFixed(1) : value.toString();

    if (valueRender) {
      return valueRender(parseFloat(displayValue));
    }

    return (
      <span className="rating-value">
        {displayValue}
      </span>
    );
  };

  /**
   * Render count
   */
  private renderCount = (): ReactNode => {
    const { showCount, count, countRender } = this.props;

    if (!showCount || !count) return null;

    if (countRender) {
      return countRender(count);
    }

    return (
      <span className="rating-count">
        ({count})
      </span>
    );
  };

  /**
   * Render clear button
   */
  private renderClearButton = (): ReactNode => {
    const { allowClear, disabled, readonly } = this.props;
    const { value } = this.state;

    if (!allowClear || disabled || readonly || value === 0) return null;

    return (
      <button
        type="button"
        className="rating-clear"
        onClick={this.handleClear}
        disabled={disabled}
        aria-label="Clear rating"
      >
        ✕
      </button>
    );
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
          🚨 Rating Error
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
      variant = 'default',
      size = 'md',
      icon = 'star',
      disabled = false,
      readonly = false,
      showValue = false,
      showCount = false,
      allowHover = true,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    const ratingStyles = createRatingStyles(theme, {
      variant,
      size,
      icon,
      disabled,
      readonly,
      showValue,
      showCount,
      allowHover
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createRatingAnimations();

    return (
      <div
        className={css`${ratingStyles} ${responsiveStyles} ${animations}`}
        role="slider"
        aria-label={ariaLabel || 'Rating'}
        aria-valuemin={0}
        aria-valuemax={this.props.max || 5}
        aria-valuenow={this.state.value}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
        onMouseLeave={this.handleMouseLeave}
      >
        <div className={`rating-container ${className || ''}`}>
          {this.renderStars()}
          {this.renderValue()}
          {this.renderCount()}
          {this.renderClearButton()}
        </div>
      </div>
    );
  }
}

export default Rating;
