/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICardProps, ICardState } from './interfaces/ICard';
import {
  createCardStyles,
  createImageStyles,
  createResponsiveStyles
} from './styles/Card.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Card Component
 * 
 * Enterprise-grade card component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Card extends PureComponent<ICardProps, ICardState> {
  static defaultProps: Partial<ICardProps> = {
    size: 'md',
    variant: 'default',
    hoverable: false,
    clickable: false,
    selected: false,
    disabled: false,
    loading: false,
    radius: 'md',
    shadow: false,
    border: true,
    padding: 'md',
    imagePosition: 'top',
    tabIndex: 0
  };

  constructor(props: ICardProps) {
    super(props);

    this.state = {
      isHovered: false,
      isFocused: false,
      isActive: false,
      isLoading: props.loading || false
    };
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ICardProps): void {
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }
  }

  /**
   * Handle card click
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { disabled, loading, clickable, onClick } = this.props;
    const { isLoading } = this.state;

    if (disabled || loading || isLoading || !clickable) {
      event.preventDefault();
      return;
    }

    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: true });

    if (this.props.onMouseEnter) {
      this.props.onMouseEnter(event);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: false });

    if (this.props.onMouseLeave) {
      this.props.onMouseLeave(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.setState({ isFocused: false });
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
          🚨 Card Error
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
      size = 'md',
      variant = 'default',
      title,
      subtitle,
      children,
      footer,
      header,
      image,
      imageAlt,
      imagePosition = 'top',
      hoverable = false,
      clickable = false,
      selected = false,
      disabled = false,
      loading = false,
      radius = 'md',
      shadow = false,
      border = true,
      padding = 'md',
      backgroundColor,
      textColor,
      className,
      testId,
      width,
      height,
      minHeight,
      maxHeight,
      id,
      tooltip,
      ariaLabel,
      ariaDescribedBy,
      autoFocus,
      tabIndex = 0,
      role
    } = this.props;

    const { isHovered, isFocused, isActive, isLoading } = this.state;

    const cardStyles = createCardStyles(theme, {
      size,
      variant,
      hoverable,
      clickable,
      selected,
      disabled,
      loading: loading || isLoading,
      radius,
      shadow,
      border,
      padding
    });
    const imageStyles = image ? createImageStyles(theme, imagePosition, { radius }) : '';
    const responsiveStyles = createResponsiveStyles(theme);

    const isDisabled = disabled || (loading || isLoading);
    const showImage = image && !isLoading;
    const showHeader = header || title || subtitle;
    const showContent = children && !isLoading;
    const showFooter = footer && !isLoading;

    return (
      <div
        id={id}
        className={css`
          ${cardStyles}
          ${responsiveStyles}
          ${className || ''}
          ${isHovered ? 'hovered' : ''}
          ${isFocused ? 'focused' : ''}
          ${isActive ? 'active' : ''}
        `}
        data-testid={testId}
        title={tooltip}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
        onClick={clickable ? this.handleClick : undefined}
        onMouseEnter={hoverable ? this.handleMouseEnter : undefined}
        onMouseLeave={hoverable ? this.handleMouseLeave : undefined}
        onFocus={clickable ? this.handleFocus : undefined}
        onBlur={clickable ? this.handleBlur : undefined}
        onMouseDown={clickable ? this.handleMouseDown : undefined}
        onMouseUp={clickable ? this.handleMouseUp : undefined}
        tabIndex={isDisabled ? -1 : tabIndex}
        role={role || (clickable ? 'button' : undefined)}
        autoFocus={autoFocus}
        style={{
          width,
          height,
          minHeight,
          maxHeight,
          backgroundColor,
          color: textColor
        }}
      >
        {showImage && (
          <img
            className={css`card-image ${imageStyles}`}
            src={image}
            alt={imageAlt || 'Card image'}
          />
        )}

        {showHeader && (
          <Container variant="default" className="card-header">
            {header || (
              <>
                {title && (
                  <Text variant="h3" className="card-title">
                    {title}
                  </Text>
                )}
                {subtitle && (
                  <Text variant="body2" className="card-subtitle">
                    {subtitle}
                  </Text>
                )}
              </>
            )}
          </Container>
        )}

        {showContent && (
          <Container variant="default" className="card-content">
            {children}
          </Container>
        )}

        {showFooter && (
          <Container variant="default" className="card-footer">
            {footer}
          </Container>
        )}
      </div>
    );
  }
}

export default Card;
