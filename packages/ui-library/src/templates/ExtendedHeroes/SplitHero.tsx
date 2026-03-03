/**
 * Split Hero Component
 * 
 * Enterprise-grade split hero with two-column layout,
 * balanced content, and comprehensive theming.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ISplitHeroProps, 
  HeroContent,
  HeroAction,
  ExtendedHeroVariant,
  ExtendedHeroSize
} from '../interfaces/ExtendedHeroes.types';
import {
  createExtendedHeroStyles,
  createHeroContentStyles
} from '../styles/ExtendedHeroes.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Split Hero Component
 * 
 * A comprehensive split hero that provides two-column layout,
 * balanced content, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class SplitHero extends React.PureComponent<ISplitHeroProps> {
  static defaultProps: Partial<ISplitHeroProps> = {
    variant: 'primary',
    size: 'md',
    testId: 'split-hero'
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
  private validateProps = (props: ISplitHeroProps): boolean => {
    if (!props.leftContent || !props.leftContent.title) {
      console.warn('SplitHero: leftContent.title is required');
      return false;
    }
    
    if (!props.rightContent || !props.rightContent.title) {
      console.warn('SplitHero: rightContent.title is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('SplitHero component requires a theme prop');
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
   * Render hero content section
   */
  private renderHeroContent = (content: HeroContent, side: 'left' | 'right'): React.ReactNode => {
    const { theme } = this.props;
    
    const contentStyles = createHeroContentStyles(theme, {
      alignment: side === 'left' ? 'left' : 'right'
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
                variant={action.variant === 'outline' ? 'ghost' : (action.variant || 'primary')}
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
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      leftContent,
      rightContent,
      variant = 'primary',
      size = 'md',
      backgroundColor,
      backgroundImage,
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
      type: 'split',
      variant,
      size,
      backgroundImage,
      backgroundColor,
      fullHeight: true
    });

    // Combine class names
    const combinedClassName = [
      heroStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        as="section"
        className={combinedClassName}
        testId={testId}
        role="banner"
        aria-label="Split hero section"
      >
        <Container variant="default" style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: heroTheme.spacing.xl,
          alignItems: 'center',
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Left Content */}
          <Container variant="default">
            {this.renderHeroContent(leftContent, 'left')}
          </Container>
          
          {/* Right Content */}
          <Container variant="default">
            {this.renderHeroContent(rightContent, 'right')}
          </Container>
        </Container>
      </Container>
    );
  }
}

export default SplitHero;
