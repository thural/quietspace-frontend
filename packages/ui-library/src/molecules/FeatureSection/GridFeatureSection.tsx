/**
 * Grid Feature Section Component
 * 
 * Enterprise-grade grid-based feature section with card layout,
 * responsive grid, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createFeatureSectionStyles,
  createResponsiveStyles,
  createFeatureSectionAnimations
} from './styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Feature Item
 */
export interface IGridFeatureItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item description */
  description: string;
  /** Item icon */
  icon?: React.ReactNode;
  /** Item image */
  image?: string;
  /** Item category */
  category?: string;
  /** Item tags */
  tags?: string[];
  /** Item link */
  link?: string;
  /** Item badge */
  badge?: string;
  /** On click handler */
  onClick?: (item: IGridFeatureItem) => void;
}

/**
 * Grid Feature Section Props
 */
export interface IGridFeatureSectionProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Feature items */
  items: IGridFeatureItem[];
  
  /** Grid columns */
  columns?: number;
  
  /** Grid gap */
  gap?: number;
  
  /** Card variant */
  cardVariant?: 'default' | 'elevated' | 'outlined' | 'minimal';
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show images */
  showImages?: boolean;
  
  /** Show categories */
  showCategories?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show badges */
  showBadges?: boolean;
  
  /** Hover effects */
  hoverEffects?: boolean;
  
  /** Section size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Section variant */
  variant?: 'default' | 'centered' | 'bordered';
  
  /** Responsive breakpoints */
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On item click */
  onItemClick?: (item: IGridFeatureItem) => void;
  
  /** On section click */
  onSectionClick?: () => void;
}

/**
 * Grid Feature Section Component
 * 
 * A comprehensive grid-based feature section that provides card layout,
 * responsive grid, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class GridFeatureSection extends React.PureComponent<IGridFeatureSectionProps> {
  static defaultProps: Partial<IGridFeatureSectionProps> = {
    columns: 3,
    gap: 24,
    cardVariant: 'default',
    showIcons: true,
    showImages: false,
    showCategories: false,
    showTags: false,
    showBadges: false,
    hoverEffects: true,
    size: 'md',
    variant: 'default',
    responsive: {
      sm: 1,
      md: 2,
      lg: 3,
      xl: 3
    },
    testId: 'grid-feature-section'
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: IGridFeatureItem): void => {
    const { onItemClick } = this.props;
    
    if (onItemClick) {
      onItemClick(item);
    }
    
    if (item.onClick) {
      item.onClick(item);
    }
    
    if (item.link) {
      window.open(item.link, '_blank');
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IGridFeatureSectionProps): boolean => {
    if (!props.theme) {
      console.warn('GridFeatureSection: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('GridFeatureSection: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get section styles
   */
  private getSectionStyles = (): React.CSSProperties => {
    const { theme, size, variant } = this.props;
    
    const baseStyles = createFeatureSectionStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        backgroundColor: theme.colors.background.primary,
        padding: `${theme.spacing.xl} 0`
      },
      centered: {
        backgroundColor: theme.colors.background.primary,
        padding: `${theme.spacing.xl} 0`,
        textAlign: 'center'
      },
      bordered: {
        backgroundColor: theme.colors.background.secondary,
        padding: `${theme.spacing.xl} 0`,
        borderTop: `1px solid ${theme.colors.border.primary}`,
        borderBottom: `1px solid ${theme.colors.border.primary}`
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[variant || 'default']
    };
  };

  /**
   * Get grid styles
   */
  private getGridStyles = (): React.CSSProperties => {
    const { theme, columns, gap, responsive } = this.props;
    
    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns || 3}, 1fr)`,
      gap: `${gap || 24}px`,
      maxWidth: '1200px',
      margin: '0 auto',
      padding: `0 ${theme.spacing.lg}`,
      
      // Responsive grid
      '@media (max-width: 640px)': {
        gridTemplateColumns: `repeat(${responsive?.sm || 1}, 1fr)`
      },
      '@media (min-width: 641px) and (max-width: 768px)': {
        gridTemplateColumns: `repeat(${responsive?.md || 2}, 1fr)`
      },
      '@media (min-width: 769px) and (max-width: 1024px)': {
        gridTemplateColumns: `repeat(${responsive?.lg || 3}, 1fr)`
      },
      '@media (min-width: 1025px)': {
        gridTemplateColumns: `repeat(${responsive?.xl || 3}, 1fr)`
      }
    };
  };

  /**
   * Get card styles
   */
  private getCardStyles = (item: IGridFeatureItem): React.CSSProperties => {
    const { theme, cardVariant, hoverEffects } = this.props;
    
    const baseStyles: React.CSSProperties = {
      padding: theme.spacing.lg,
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.background.primary,
      border: `1px solid ${theme.colors.border.primary}`,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    };
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        ':hover': hoverEffects ? {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)'
        } : {}
      },
      elevated: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        ':hover': hoverEffects ? {
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)'
        } : {}
      },
      outlined: {
        border: `2px solid ${theme.colors.border.primary}`,
        ':hover': hoverEffects ? {
          borderColor: theme.colors.brand?.['500'] || '#3b82f6',
          transform: 'translateY(-2px)'
        } : {}
      },
      minimal: {
        border: 'none',
        padding: theme.spacing.md,
        ':hover': hoverEffects ? {
          backgroundColor: theme.colors.background.secondary
        } : {}
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[cardVariant || 'default']
    };
  };

  /**
   * Render header
   */
  private renderHeader = (): React.ReactNode => {
    const { theme, title, subtitle, variant } = this.props;
    
    if (!title && !subtitle) return null;
    
    return (
      <div style={{
        textAlign: variant === 'centered' ? 'center' : 'left',
        marginBottom: theme.spacing.xl,
        padding: `0 ${theme.spacing.lg}`
      }}>
        {title && (
          <Text
            theme={theme}
            variant="h2"
            weight="bold"
            color="primary"
            style={{ marginBottom: theme.spacing.md }}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ lineHeight: 1.6 }}
          >
            {subtitle}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render feature card
   */
  private renderFeatureCard = (item: IGridFeatureItem): React.ReactNode => {
    const { theme, showIcons, showImages, showCategories, showTags, showBadges } = this.props;
    
    return (
      <div
        key={item.id}
        style={this.getCardStyles(item)}
        onClick={() => this.handleItemClick(item)}
      >
        {/* Badge */}
        {showBadges && item.badge && (
          <div style={{
            position: 'absolute',
            top: theme.spacing.sm,
            right: theme.spacing.sm,
            background: theme.colors.brand?.['500'] || '#3b82f6',
            color: theme.colors.text.inverse || '#ffffff',
            padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
            borderRadius: theme.radius.full,
            fontSize: theme.typography.fontSize.xs,
            fontWeight: theme.typography.fontWeight.semibold
          }}>
            {item.badge}
          </div>
        )}
        
        {/* Icon or Image */}
        {(showIcons || showImages) && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: theme.spacing.md,
            height: '64px',
            alignItems: 'center'
          }}>
            {showImages && item.image ? (
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '64px',
                  height: '64px',
                  objectFit: 'cover',
                  borderRadius: theme.radius.md
                }}
              />
            ) : showIcons && item.icon ? (
              <div style={{
                fontSize: theme.typography.fontSize['3xl'],
                color: theme.colors.brand?.['500'] || '#3b82f6'
              }}>
                {item.icon}
              </div>
            ) : null}
          </div>
        )}
        
        {/* Category */}
        {showCategories && item.category && (
          <div style={{ marginBottom: theme.spacing.sm }}>
            <Text
              theme={theme}
              variant="caption"
              color="tertiary"
              weight="medium"
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {item.category}
            </Text>
          </div>
        )}
        
        {/* Title */}
        <Text
          theme={theme}
          variant="h5"
          weight="semibold"
          color="primary"
          style={{ marginBottom: theme.spacing.sm }}
        >
          {item.title}
        </Text>
        
        {/* Description */}
        <Text
          theme={theme}
          variant="body2"
          color="secondary"
          style={{ lineHeight: 1.6, marginBottom: theme.spacing.md }}
        >
          {item.description}
        </Text>
        
        {/* Tags */}
        {showTags && item.tags && item.tags.length > 0 && (
          <div style={{
            display: 'flex',
            gap: theme.spacing.xs,
            flexWrap: 'wrap'
          }}>
            {item.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                style={{
                  background: theme.colors.background.secondary,
                  color: theme.colors.text.secondary,
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  borderRadius: theme.radius.sm,
                  fontSize: theme.typography.fontSize.xs
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const sectionTheme = this.getTheme();

    // Generate styles
    const sectionStyles = this.getSectionStyles();
    const gridStyles = this.getGridStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <section
        className={combinedClassName}
        data-testid={testId}
        style={sectionStyles}
      >
        {/* Header */}
        {this.renderHeader()}
        
        {/* Grid */}
        <div style={gridStyles}>
          {this.props.items.map(item => 
            this.renderFeatureCard(item)
          )}
        </div>
      </section>
    );
  }
}

export default GridFeatureSection;
