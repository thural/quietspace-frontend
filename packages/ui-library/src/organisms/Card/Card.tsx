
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
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';
import LoadingState from '../../molecules/LoadingState/LoadingState';
import ErrorState from '../../molecules/ErrorState/ErrorState';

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
 * content containers with images, text, and actions. Refactored with atomic
 * composition for better separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Card extends BaseClassComponent<ICardProps, ICardExtendedState> {
  static displayName = 'Card';

  static defaultProps: Partial<ICardProps> = {
    variant: 'default',
    padding: 'md',
    interactive: false,
    shadow: true,
    radius: 'md',
    loading: false,
    loadingMessage: 'Loading...'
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
        <Image
          theme={theme}
          src={image}
          alt="Card image"
          fit="cover"
          className="card-image"
        />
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

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage, theme } = this.props;

    return (
      <LoadingState
        theme={theme}
        message={loadingMessage}
        variant="subtle"
        size="md"
        className="card-loading"
      />
    );
  };

  /**
   * Render error state
   */
  private renderError = (): ReactNode => {
    const { error, theme } = this.props;

    if (!error) return null;

    return (
      <ErrorState
        theme={theme}
        message={typeof error === 'string' ? error : error.message || 'An error occurred'}
        variant="subtle"
        size="sm"
        className="card-error"
      />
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
      loading,
      error,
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
        {loading ? (
          this.renderLoading()
        ) : error ? (
          this.renderError()
        ) : (
          <>
            {this.renderImage()}
            {this.renderCardContent()}
            {this.renderFooter()}
          </>
        )}
      </div>
    );
  }
}

export default Card;
