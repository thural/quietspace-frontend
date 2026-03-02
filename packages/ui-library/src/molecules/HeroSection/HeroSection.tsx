import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IHeroSectionProps,
  IHeroSectionState,
  HeroSectionAction,
  HeroSectionBackground
} from './interfaces/IHeroSection';
import {
  createHeroSectionStyles,
  createResponsiveStyles,
  createHeroSectionAnimations
} from './styles/HeroSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * HeroSection Component
 * 
 * Enterprise-grade hero section component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class HeroSection extends React.PureComponent<IHeroSectionProps, IHeroSectionState> {
  static defaultProps: Partial<IHeroSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading hero section...',
    showOverlay: false,
    emptyMessage: 'No content available',
    ariaLive: 'polite'
  };

  private heroSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: IHeroSectionProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      activeAction: undefined,
      backgroundLoaded: false,
      error: undefined
    };
  }

  /**
   * Component did mount - set up hero section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);

    // Load background if needed
    if (this.props.background) {
      this.loadBackground();
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IHeroSectionProps): void {
    const { loading, actions, background } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.actions !== actions) {
      this.setState({
        activeAction: actions?.find(action => action.loading)
      });
    }

    if (prevProps.background !== background) {
      this.loadBackground();
    }
  }

  /**
   * Component will unmount - clean up hero section
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Load background
   */
  private loadBackground = (): void => {
    const { background } = this.props;

    if (background && background.src) {
      // Simulate background loading
      this.setState({ backgroundLoaded: false });

      // Simulate async loading
      setTimeout(() => {
        this.setState({ backgroundLoaded: true });
      }, 100);
    } else {
      this.setState({ backgroundLoaded: true });
    }
  };

  /**
   * Handle title click
   */
  private handleTitleClick = (): void => {
    const { disabled, readonly, onTitleClick } = this.props;

    if (disabled || readonly) return;

    onTitleClick?.();
  };

  /**
   * Handle subtitle click
   */
  private handleSubtitleClick = (): void => {
    const { disabled, readonly, onSubtitleClick } = this.props;

    if (disabled || readonly) return;

    onSubtitleClick?.();
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: HeroSectionAction): void => {
    const { disabled, readonly, onActionClick } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeAction: action });
    onActionClick?.(action);

    if (action.onClick) {
      action.onClick();
    }
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({ activeAction: undefined });
  };

  /**
   * Render action
   */
  private renderAction = (action: HeroSectionAction, index: number): ReactNode => {
    const { actionsRender } = this.props;

    if (actionsRender) {
      return actionsRender([action]);
    }

    return (
      <a
        key={action.id}
        href={action.url}
        className={`hero-action ${action.variant || 'default'} ${action.disabled ? 'disabled' : ''} ${action.loading ? 'loading' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          if (!action.disabled && !action.loading) {
            this.handleActionClick(action);
          }
        }}
        role="button"
        aria-label={action.label}
        aria-disabled={action.disabled}
      >
        {action.icon && (
          <div className="hero-action-icon">
            {action.icon}
          </div>
        )}

        <span>
          {action.loading ? '⏳' : action.label}
        </span>

        {action.badge && (
          <div className="hero-action-badge">
            {action.badge}
          </div>
        )}
      </a>
    );
  };

  /**
   * Render background
   */
  private renderBackground = (): ReactNode => {
    const { background, backgroundRender } = this.props;
    const { backgroundLoaded } = this.state;

    if (backgroundRender) {
      return backgroundRender(background);
    }

    if (!background) {
      return null;
    }

    return (
      <div className="hero-background">
        {background.type === 'image' && background.src && (
          <img
            src={background.src}
            alt="Hero background"
            onLoad={() => this.setState({ backgroundLoaded: true })}
            onError={() => this.setState({ backgroundLoaded: false })}
          />
        )}

        {background.type === 'video' && background.src && (
          <video
            src={background.src}
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={() => this.setState({ backgroundLoaded: true })}
            onError={() => this.setState({ backgroundLoaded: false })}
          />
        )}

        {background.type === 'gradient' && background.gradient && (
          <div
            className="hero-gradient"
            style={{
              background: `linear-gradient(${background.gradient.direction || 'to-right'}, ${background.gradient.start}, ${background.gradient.end})`
            }}
          />
        )}

        {background.type === 'color' && background.color && (
          <div
            style={{
              backgroundColor: background.color
            }}
          />
        )}

        {background.overlay && (
          <div
            className="hero-overlay"
            style={{
              backgroundColor: background.overlay.color,
              opacity: background.overlay.opacity
            }}
          />
        )}

        {!backgroundLoaded && (
          <div className={css`
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: ${this.props.theme.colors.text.secondary};
            font-size: ${this.props.theme.typography.fontSize.lg};
          `}>
            ⏳
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="hero-section-loading">
        <Container variant="default" className="hero-spinner">⏳</Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Hero Section Error
        </Text>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'default',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showOverlay = false,
      title,
      subtitle,
      description,
      background,
      actions,
      content,
      emptyMessage,
      errorMessage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, activeAction } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const heroSectionStyles = createHeroSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasOverlay: showOverlay,
      hasTitle: !!title,
      hasSubtitle: !!subtitle,
      hasDescription: !!description,
      hasActions: !!(actions && actions.length > 0),
      hasBackground: !!background,
      height: this.props.height
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createHeroSectionAnimations();

    return (
      <div
        className={css`${heroSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.heroSectionRef}
        role="banner"
        aria-label={ariaLabel || 'Hero Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {this.renderBackground()}

        {showOverlay && (
          <div className={css`
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.1);
            z-index: 1;
          `} />
        )}

        <Container variant="default" className="hero-content">
          {title && (
            <Text
              variant="h1"
              className="hero-title"
              onClick={this.handleTitleClick}
              role={this.props.onTitleClick ? 'button' : 'heading'}
              tabIndex={this.props.onTitleClick ? 0 : undefined}
              as={this.props.onTitleClick ? 'button' : 'h1'}
            >
              {title}
            </Text>
          )}

          {subtitle && (
            <Text
              variant="h2"
              className="hero-subtitle"
              onClick={this.handleSubtitleClick}
              role={this.props.onSubtitleClick ? 'button' : 'heading'}
              tabIndex={this.props.onSubtitleClick ? 0 : undefined}
              as={this.props.onSubtitleClick ? 'button' : 'h2'}
            >
              {subtitle}
            </Text>
          )}

          {description && (
            <Text variant="body1" className="hero-description">
              {description}
            </Text>
          )}

          {content && (
            <Container variant="default" className="hero-custom-content">
              {content}
            </Container>
          )}

          {actions && actions.length > 0 && (
            <Container variant="default" className="hero-actions">
              {actions.map((action, index) => this.renderAction(action, index))}
            </Container>
          )}

          {(!title && !subtitle && !description && !content && !actions) && (
            <Container variant="default" className="hero-section-empty">
              <Container variant="default" className="hero-empty-icon">📭</Container>
              <Text variant="body2" className="hero-empty-text">
                {emptyMessage}
              </Text>
            </Container>
          )}
        </Container>
      </div>
    );
  }
}

export default HeroSection;
