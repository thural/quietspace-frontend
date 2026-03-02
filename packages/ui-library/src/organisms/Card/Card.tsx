
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ICardProps, ICardState } from './interfaces/ICard';
import {
  createCardContainerStyles,
  createCardImageStyles,
  createCardContentStyles,
  cardFooterStyles
} from './styles/CardStyles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Extended state interface for Card component
 */
interface ICardExtendedState extends ICardState {
  /** Additional state properties if needed */
}

/**
 * Enterprise Card Component
 * 
 * A versatile card component that combines atoms and molecules to create
 * content containers with images, text, and actions. Built using enterprise
 * BaseClassComponent pattern with proper lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Card extends BaseClassComponent<ICardProps, ICardExtendedState> {
  static displayName = 'Card';

  static defaultProps: Partial<ICardProps> = {
    variant: 'default',
    padding: 'md',
    interactive: false,
    shadow: true,
    radius: 'md'
  };

  protected override getInitialState(): Partial<ICardExtendedState> {
    return {
      isHovered: false,
      isFocused: false
    };
  }

  private handleMouseEnter = (): void => {
    if (this.props.interactive) {
      this.safeSetState({ isHovered: true });
    }
  };

  private handleMouseLeave = (): void => {
    if (this.props.interactive) {
      this.safeSetState({ isHovered: false });
    }
  };

  private handleFocus = (): void => {
    if (this.props.interactive) {
      this.safeSetState({ isFocused: true });
    }
  };

  private handleBlur = (): void => {
    if (this.props.interactive) {
      this.safeSetState({ isFocused: false });
    }
  };

  private handleClick = (event?: React.MouseEvent): void => {
    const { interactive } = this.props;
    if (interactive && this.props.onClick) {
      this.props.onClick(event || ({} as React.MouseEvent));
    }
  };

  private renderImage = (): ReactNode => {
    const { image, theme } = this.props;

    if (!image) return null;

    return (
      <Container variant="default" className={createCardImageStyles(theme)}>
        <img src={image} alt="Card image" />
      </Container>
    );
  };

  private renderCardContent = (): ReactNode => {
    const { title, subtitle, children, padding = 'md', theme } = this.props;

    if (!title && !subtitle && !children) return null;

    return (
      <Container variant="default" className={createCardContentStyles(theme, padding)}>
        {title && <Text variant="h3" className="card-title">{title}</Text>}
        {subtitle && <Text variant="body2" className="card-subtitle">{subtitle}</Text>}
        {children && <Container variant="default" className="card-description">{children}</Container>}
      </Container>
    );
  };

  private renderFooter = (): ReactNode => {
    const { footer, theme } = this.props;

    if (!footer) return null;

    return (
      <Container variant="default" className={cardFooterStyles(theme)}>
        {footer}
      </Container>
    );
  };

  protected override renderContent(): ReactNode {
    const {
      variant = 'default',
      interactive = false,
      shadow = true,
      className,
      testId = 'card',
      theme,
      ...rest
    } = this.props;

    const { isHovered, isFocused } = this.state;

    return (
      <div
        className={cx(createCardContainerStyles(theme, variant, interactive, shadow, isHovered, isFocused), className)}
        data-testid={testId}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleClick}
        tabIndex={interactive ? 0 : undefined}
        role={interactive ? 'button' : undefined}
        {...rest}
      >
        {this.renderImage()}
        {this.renderCardContent()}
        {this.renderFooter()}
      </div>
    );
  }
}

export default Card;
