/**
 * Form Hero Component
 * 
 * Enterprise-grade form hero with embedded form,
 * balanced layout, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IFormHeroProps, 
  HeroContent,
  HeroAction,
  ExtendedHeroVariant,
  ExtendedHeroSize,
  ExtendedHeroAlignment
} from '../interfaces/ExtendedHeroes.types';
import {
  createExtendedHeroStyles,
  createHeroContentStyles,
  createHeroFormStyles
} from '../styles/ExtendedHeroes.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Form Hero Component
 * 
 * A comprehensive form hero that provides embedded form,
 * balanced layout, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class FormHero extends React.PureComponent<IFormHeroProps> {
  static defaultProps: Partial<IFormHeroProps> = {
    variant: 'primary',
    size: 'md',
    alignment: 'left',
    formPosition: 'right',
    testId: 'form-hero'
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
   * Handle form submit
   */
  private handleFormSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    if (this.props.onFormSubmit) {
      this.props.onFormSubmit(data);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IFormHeroProps): boolean => {
    if (!props.content || !props.content.title) {
      console.warn('FormHero: content.title is required');
      return false;
    }
    
    if (!props.formContent) {
      console.warn('FormHero: formContent is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('FormHero component requires a theme prop');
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
   * Render form content
   */
  private renderFormContent = (): React.ReactNode => {
    const { theme, formContent, formBackground } = this.props;
    
    const formStyles = createHeroFormStyles(theme, {
      background: formBackground
    });
    
    return (
      <div className={formStyles}>
        {typeof formContent === 'string' ? (
          <div dangerouslySetInnerHTML={{ __html: formContent }} />
        ) : (
          formContent
        )}
      </div>
    );
  };

  /**
   * Get layout grid based on form position
   */
  private getLayoutGrid = (): React.CSSProperties => {
    const { formPosition } = this.props;
    
    switch (formPosition) {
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
      formContent,
      formPosition = 'right',
      variant = 'primary',
      size = 'md',
      alignment = 'left',
      backgroundColor,
      backgroundImage,
      formBackground,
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
      type: 'form',
      variant,
      size,
      backgroundColor,
      backgroundImage,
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
      <section
        className={combinedClassName}
        data-testid={testId}
        role="banner"
        aria-label="Form hero section"
      >
        {/* Hero Content Container */}
        <div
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
          {/* Render content and form based on position */}
          {formPosition === 'left' ? (
            <>
              {this.renderFormContent()}
              {this.renderHeroContent()}
            </>
          ) : formPosition === 'right' ? (
            <>
              {this.renderHeroContent()}
              {this.renderFormContent()}
            </>
          ) : (
            <>
              {this.renderHeroContent()}
              {this.renderFormContent()}
            </>
          )}
        </div>
      </section>
    );
  }
}

export default FormHero;
