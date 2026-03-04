/**
 * Illustration Hero Component
 *
 * Enterprise-grade illustration hero with custom illustrations,
 * balanced layout, and comprehensive theming.
 *
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type {ThemeTokens} from '@quiet-space/core-theming';
import type {HeroAction, IIllustrationHeroProps} from '../interfaces/ExtendedHeroes.types';
import {
  createExtendedHeroStyles,
  createHeroContentStyles,
  createHeroIllustrationStyles
} from '../styles/ExtendedHeroes.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';

/**
 * Illustration Hero Component
 *
 * A comprehensive illustration hero that provides custom illustrations,
 * balanced layout, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class IllustrationHero extends React.PureComponent<IIllustrationHeroProps> {
  static defaultProps: Partial<IIllustrationHeroProps> = {
    variant: 'primary',
    size: 'md',
    alignment: 'left',
    illustrationPosition: 'right',
    animated: true,
    testId: 'illustration-hero'
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: HeroAction): void => {
    const { onActionClick } = this.props;

    if (onActionClick) {
      onActionClick(action);
    }

    if (action.onClick) {
      action.onClick();
    }

    if (action.url) {
      window.location.href = action.url;
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IIllustrationHeroProps): boolean => {
    if (!props.content || !props.content.title) {
      console.warn('IllustrationHero: content.title is required');
      return false;
    }

    if (!props.illustration) {
      console.warn('IllustrationHero: illustration is required');
      return false;
    }

    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('IllustrationHero component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render hero content
   */
  private renderHeroContent = (): React.ReactNode => {
    const { theme, content, alignment } = this.props;

    const contentStyles = createHeroContentStyles(theme, {
      alignment,
      maxWidth: '600px'
    });

    return (
      <Container variant="default" className={contentStyles}>
        {/* Title */}
        <Text
          theme={theme}
          variant="h1"
          weight="bold"
          color="inherit"
          className="hero-title"
        >
          {content.title}
        </Text>

        {/* Subtitle */}
        {content.subtitle && (
          <Text
            theme={theme}
            variant="h3"
            weight="medium"
            color="inherit"
            className="hero-subtitle"
          >
            {content.subtitle}
          </Text>
        )}

        {/* Description */}
        {content.description && (
          <Text
            theme={theme}
            variant="body1"
            color="inherit"
            className="hero-description"
          >
            {content.description}
          </Text>
        )}

        {/* Actions */}
        {content.actions && content.actions.length > 0 && (
          <Container variant="default" className="hero-actions">
            {content.actions.map(action => (
              <Button
                key={action.id}
                theme={theme}
                variant={action.variant || 'primary'}
                size={action.size || 'md'}
                onClick={() => this.handleActionClick(action)}
                disabled={action.disabled}
                style={{
                  background: action.variant === 'outline' ? 'transparent' : undefined,
                  border: action.variant === 'outline' ? `2px solid ${theme.colors.brand?.['500'] || '#3b82f6'}` : undefined,
                  color: action.variant === 'outline' ? theme.colors.brand?.['500'] || '#3b82f6' : undefined
                }}
              >
                {action.icon && <Text variant="body2" style={{ marginRight: theme.spacing.xs }}>{action.icon}</Text>}
                <Text variant="body2">{action.label}</Text>
              </Button>
            ))}
          </Container>
        )}

        {/* Custom Content */}
        {content.customContent}
      </Container>
    );
  };

  /**
   * Render illustration
   */
  private renderIllustration = (): React.ReactNode => {
    const { theme, illustration, animated } = this.props;

    const illustrationStyles = createHeroIllustrationStyles(theme, {
      animated
    });

    return (
      <Container variant="default" className={illustrationStyles}>
        {typeof illustration === 'string' ? (
          <Image
            src={illustration}
            alt="Hero illustration"
            className="illustration-image"
          />
        ) : (
          illustration
        )}
      </Container>
    );
  };

  /**
   * Get layout grid based on illustration position
   */
  private getLayoutGrid = (): React.CSSProperties => {
    const { illustrationPosition } = this.props;

    switch (illustrationPosition) {
      case 'left':
        return {
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: this.getTheme().spacing.xl,
          alignItems: 'center'
        };
      case 'right':
        return {
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: this.getTheme().spacing.xl,
          alignItems: 'center'
        };
      case 'top':
        return {
          display: 'flex',
          flexDirection: 'column',
          gap: this.getTheme().spacing.xl,
          alignItems: 'center'
        };
      case 'bottom':
        return {
          display: 'flex',
          flexDirection: 'column-reverse',
          gap: this.getTheme().spacing.xl,
          alignItems: 'center'
        };
      default:
        return {
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: this.getTheme().spacing.xl,
          alignItems: 'center'
        };
    }
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      content,
      illustration,
      illustrationPosition = 'right',
      variant = 'primary',
      size = 'md',
      alignment = 'left',
      backgroundColor,
      backgroundPattern,
      animated = true,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const heroTheme = this.getTheme();

    // Generate styles
    const heroStyles = createExtendedHeroStyles(heroTheme, {
      type: 'illustration',
      variant,
      size,
      backgroundColor,
      fullHeight: true
    });

    // Combine class names
    const combinedClassName = [
      heroStyles,
      className
    ].filter(Boolean).join(' ');

    // Get layout grid
    const layoutGrid = this.getLayoutGrid();

    return (
      <Container
        variant="default"
        as="section"
        className={combinedClassName}
        testId={testId}
        role="banner"
        aria-label="Illustration hero section"
      >
        {/* Background Pattern */}
        {backgroundPattern && (
          <Container
            variant="default"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: 0.1,
              zIndex: 0,
              backgroundImage: this.getPatternStyle(backgroundPattern),
              backgroundSize: '40px 40px'
            }}
          />
        )}

        {/* Hero Content Container */}
        <Container
          variant="default"
          style={{
            ...layoutGrid,
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: heroTheme.spacing.xl
          }}
        >
          {/* Render content and illustration based on position */}
          {illustrationPosition === 'left' ? (
            <>
              {this.renderIllustration()}
              {this.renderHeroContent()}
            </>
          ) : illustrationPosition === 'right' ? (
            <>
              {this.renderHeroContent()}
              {this.renderIllustration()}
            </>
          ) : illustrationPosition === 'top' ? (
            <>
              {this.renderIllustration()}
              {this.renderHeroContent()}
            </>
          ) : illustrationPosition === 'bottom' ? (
            <>
              {this.renderHeroContent()}
              {this.renderIllustration()}
            </>
          ) : (
            <>
              {this.renderHeroContent()}
              {this.renderIllustration()}
            </>
          )}
        </Container>
      </Container>
    );
  }

  /**
   * Get pattern style based on pattern type
   */
  private getPatternStyle = (pattern: string): string => {
    switch (pattern) {
      case 'dots':
        return 'radial-gradient(circle, currentColor 1px, transparent 1px)';
      case 'lines':
        return 'repeating-linear-gradient(45deg, currentColor, currentColor 1px, transparent 1px, transparent 10px)';
      case 'grid':
        return 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)';
      case 'waves':
        return 'repeating-radial-gradient(circle at 0 0, transparent 0, currentColor 1px, transparent 2px, transparent 10px)';
      default:
        return 'none';
    }
  };
}

export default IllustrationHero;
