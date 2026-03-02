import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IChipProps, IChipState } from './interfaces/IChip';
import {
  createChipStyles,
  createResponsiveStyles,
  createChipAnimations
} from './styles/Chip.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Chip Component
 * 
 * Enterprise-grade chip component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Chip extends React.PureComponent<IChipProps, IChipState> {
  static defaultProps: Partial<IChipProps> = {
    variant: 'default',
    size: 'md',
    shape: 'rounded',
    disabled: false,
    selected: false,
    closable: false,
    ariaLive: 'off'
  };

  constructor(props: IChipProps) {
    super(props);

    this.state = {
      isMounted: false,
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Component did mount - set up chip
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component will unmount - clean up chip
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { disabled, onClick, href } = this.props;

    if (disabled) return;

    if (onClick) {
      onClick();
    } else if (href) {
      window.location.href = href;
    }
  };

  /**
   * Handle close
   */
  private handleClose = (event: React.MouseEvent): void => {
    const { disabled, onClose } = this.props;

    event.stopPropagation();
    event.preventDefault();

    if (disabled || !onClose) return;

    onClose();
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
   * Handle focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Render icon
   */
  private renderIcon = (): ReactNode => {
    const { icon, iconRender } = this.props;

    if (!icon) return null;

    if (iconRender) {
      return iconRender(icon);
    }

    return (
      <span className="chip-icon">
        {icon}
      </span>
    );
  };

  /**
   * Render label
   */
  private renderLabel = (): ReactNode => {
    const { label, labelRender } = this.props;

    if (labelRender) {
      return labelRender(label);
    }

    return (
      <span className="chip-label">
        {label}
      </span>
    );
  };

  /**
   * Render close button
   */
  private renderCloseButton = (): ReactNode => {
    const { closable, closeIcon, closeRender, theme } = this.props;

    if (!closable) return null;

    if (closeRender) {
      return closeRender();
    }

    return (
      <Button
        variant="ghost"
        size="xs"
        theme={theme}
        className="chip-close"
        onClick={this.handleClose}
        aria-label="Remove chip"
      >
        {closeIcon || '×'}
      </Button>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.sm};
        font-size: ${theme.typography.fontSize.sm};
        text-align: center;
      `}>
        <div className={css`
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.xs};
        `}>
          🚨 Chip Error
        </div>

        <Text variant="body2" className={css`margin: 0; font-size: ${theme.typography.fontSize.xs};`}>
          {error.message}
        </Text>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      label,
      variant = 'default',
      size = 'md',
      shape = 'rounded',
      disabled = false,
      selected = false,
      closable = false,
      icon,
      href,
      chipRender,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'off'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    if (chipRender) {
      return chipRender(this.props);
    }

    const chipStyles = createChipStyles(theme, {
      variant,
      size,
      shape,
      disabled,
      selected,
      closable,
      hasIcon: !!icon,
      isLink: !!href
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createChipAnimations();

    const Component = href ? 'a' : 'div';

    return (
      <Component
        className={css`${chipStyles} ${responsiveStyles} ${animations} ${className || ''}`}
        href={href}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        role={href ? 'link' : 'button'}
        aria-label={ariaLabel || (typeof label === 'string' ? label : 'Chip')}
        aria-describedby={ariaDescribedBy}
        aria-live={ariaLive}
        aria-pressed={selected}
        aria-disabled={disabled}
        data-testid={testId}
        id={id}
        tabIndex={disabled ? -1 : 0}
      >
        {this.renderIcon()}
        {this.renderLabel()}
        {this.renderCloseButton()}
      </Component>
    );
  }
}

export default Chip;
