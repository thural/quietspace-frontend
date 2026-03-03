/**
 * Split Hero Component
 * 
 * Enterprise-grade split hero with two-column layout,
 * balanced content, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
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
      <div className={contentStyles}>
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
          <div className="hero-actions">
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
                {action.icon && <span style={{ marginRight: theme.spacing.xs }}>{action.icon}</span>}
                {action.label}
              </Button>
            ))}
          </div>
        )}
        
        {/* Custom Content */}
        {content.customContent}
      </div>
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
      <section
        className={combinedClassName}
        data-testid={testId}
        role="banner"
        aria-label="Split hero section"
      >
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: heroTheme.spacing.xl,
          alignItems: 'center',
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Left Content */}
          <div>
            {this.renderHeroContent(leftContent, 'left')}
          </div>
          
          {/* Right Content */}
          <div>
            {this.renderHeroContent(rightContent, 'right')}
          </div>
        </div>
      </section>
    );
  }
}

export default SplitHero;
