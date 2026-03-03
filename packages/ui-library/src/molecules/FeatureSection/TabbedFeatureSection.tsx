/**
 * Tabbed Feature Section Component
 * 
 * Enterprise-grade tabbed feature section with category organization,
  * smooth transitions, and comprehensive theming.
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
 * Feature Category
 */
export interface IFeatureCategory {
  /** Category ID */
  id: string;
  /** Category name */
  name: string;
  /** Category icon */
  icon?: React.ReactNode;
  /** Category description */
  description?: string;
  /** Category items count */
  itemCount?: number;
}

/**
 * Tabbed Feature Item
 */
export interface ITabbedFeatureItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item description */
  description: string;
  /** Item category ID */
  categoryId: string;
  /** Item icon */
  icon?: React.ReactNode;
  /** Item image */
  image?: string;
  /** Item tags */
  tags?: string[];
  /** Item link */
  link?: string;
  /** Item badge */
  badge?: string;
  /** On click handler */
  onClick?: (item: ITabbedFeatureItem) => void;
}

/**
 * Tabbed Feature Section Props
 */
export interface ITabbedFeatureSectionProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Feature categories */
  categories: IFeatureCategory[];
  
  /** Feature items */
  items: ITabbedFeatureItem[];
  
  /** Default active category */
  defaultActiveCategory?: string;
  
  /** Tab position */
  tabPosition?: 'top' | 'left' | 'right';
  
  /** Tab variant */
  tabVariant?: 'default' | 'pills' | 'underline';
  
  /** Show category icons */
  showCategoryIcons?: boolean;
  
  /** Show category descriptions */
  showCategoryDescriptions?: boolean;
  
  /** Show item counts */
  showItemCounts?: boolean;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show images */
  showImages?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show badges */
  showBadges?: boolean;
  
  /** Layout columns */
  columns?: number;
  
  /** Animation duration */
  animationDuration?: number;
  
  /** Section size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Section variant */
  variant?: 'default' | 'centered' | 'bordered';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On category change */
  onCategoryChange?: (categoryId: string) => void;
  
  /** On item click */
  onItemClick?: (item: ITabbedFeatureItem) => void;
  
  /** On section click */
  onSectionClick?: () => void;
}

/**
 * Tabbed Feature Section Component
 * 
 * A comprehensive tabbed feature section that provides category organization,
 * smooth transitions, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class TabbedFeatureSection extends React.PureComponent<ITabbedFeatureSectionProps, { 
  activeCategory: string;
}> {
  static defaultProps: Partial<ITabbedFeatureSectionProps> = {
    showCategoryIcons: true,
    showCategoryDescriptions: false,
    showItemCounts: true,
    showIcons: true,
    showImages: false,
    showTags: false,
    showBadges: false,
    columns: 3,
    animationDuration: 300,
    tabPosition: 'top',
    tabVariant: 'default',
    size: 'md',
    variant: 'default',
    testId: 'tabbed-feature-section'
  };

  /**
   * Component state
   */
  public state = {
    activeCategory: this.props.defaultActiveCategory || ''
  };

  /**
   * Component did mount - set initial active category
   */
  public componentDidMount(): void {
    if (!this.state.activeCategory && this.props.categories.length > 0) {
      this.setState({ activeCategory: this.props.categories[0].id });
    }
  }

  /**
   * Handle category change
   */
  private handleCategoryChange = (categoryId: string): void => {
    this.setState({ activeCategory: categoryId });
    
    if (this.props.onCategoryChange) {
      this.props.onCategoryChange(categoryId);
    }
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: ITabbedFeatureItem): void => {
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
  private validateProps = (props: ITabbedFeatureSectionProps): boolean => {
    if (!props.theme) {
      console.warn('TabbedFeatureSection: theme prop is required');
      return false;
    }
    
    if (!props.categories || props.categories.length === 0) {
      console.warn('TabbedFeatureSection: categories prop is required and cannot be empty');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('TabbedFeatureSection: items prop is required and cannot be empty');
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
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, tabPosition } = this.props;
    
    const layoutStyles: Record<string, React.CSSProperties> = {
      top: {
        display: 'flex',
        flexDirection: 'column'
      },
      left: {
        display: 'flex',
        flexDirection: 'row'
      },
      right: {
        display: 'flex',
        flexDirection: 'row-reverse'
      }
    };
    
    return {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: `0 ${theme.spacing.lg}`,
      ...layoutStyles[tabPosition || 'top']
    };
  };

  /**
   * Get tab container styles
   */
  private getTabContainerStyles = (): React.CSSProperties => {
    const { theme, tabPosition, tabVariant } = this.props;
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.xl
    };
    
    if (tabPosition === 'left' || tabPosition === 'right') {
      baseStyles.flexDirection = 'column';
      baseStyles.marginBottom = 0;
      baseStyles.marginRight = tabPosition === 'left' ? theme.spacing.xl : 0;
      baseStyles.marginLeft = tabPosition === 'right' ? theme.spacing.xl : 0;
      baseStyles.flexShrink = 0;
    }
    
    if (tabVariant === 'underline') {
      baseStyles.borderBottom = `1px solid ${theme.colors.border.primary}`;
    }
    
    return baseStyles;
  };

  /**
   * Get tab styles
   */
  private getTabStyles = (category: IFeatureCategory, isActive: boolean): React.CSSProperties => {
    const { theme, tabVariant, tabPosition } = this.props;
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      borderRadius: tabVariant === 'pills' ? theme.radius.full : theme.radius.md,
      border: 'none',
      backgroundColor: isActive ? theme.colors.brand?.['500'] || '#3b82f6' : 'transparent',
      color: isActive ? theme.colors.text.inverse || '#ffffff' : theme.colors.text.primary,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      position: 'relative'
    };
    
    if (tabPosition === 'left' || tabPosition === 'right') {
      baseStyles.justifyContent = 'flex-start';
      baseStyles.padding = `${theme.spacing.md}`;
      baseStyles.textAlign = 'left';
    }
    
    if (tabVariant === 'underline') {
      baseStyles.backgroundColor = 'transparent';
      baseStyles.borderRadius = '0';
      baseStyles.borderBottom = isActive ? `2px solid ${theme.colors.brand?.['500'] || '#3b82f6'}` : 'none';
      baseStyles.color = isActive ? (theme.colors.brand?.['500'] || '#3b82f6') : theme.colors.text.primary;
    }
    
    return baseStyles;
  };

  /**
   * Get content container styles
   */
  private getContentContainerStyles = (): React.CSSProperties => {
    const { theme, tabPosition } = this.props;
    
    if (tabPosition === 'left' || tabPosition === 'right') {
      return {
        flex: 1
      };
    }
    
    return {
      flex: 1
    };
  };

  /**
   * Get grid styles
   */
  private getGridStyles = (): React.CSSProperties => {
    const { theme, columns } = this.props;
    
    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns || 3}, 1fr)`,
      gap: theme.spacing.lg,
      
      // Responsive grid
      '@media (max-width: 768px)': {
        gridTemplateColumns: '1fr'
      },
      '@media (min-width: 769px) and (max-width: 1024px)': {
        gridTemplateColumns: `repeat(${Math.min(columns || 3, 2)}, 1fr)`
      }
    };
  };

  /**
   * Get filtered items for active category
   */
  private getFilteredItems = (): ITabbedFeatureItem[] => {
    const { items } = this.props;
    const { activeCategory } = this.state;
    
    return items.filter(item => item.categoryId === activeCategory);
  };

  /**
   * Get category item count
   */
  private getCategoryItemCount = (categoryId: string): number => {
    const { items } = this.props;
    return items.filter(item => item.categoryId === categoryId).length;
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
        marginBottom: theme.spacing.xl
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
   * Render category tabs
   */
  private renderCategoryTabs = (): React.ReactNode => {
    const { theme, categories, showCategoryIcons, showItemCounts } = this.props;
    const { activeCategory } = this.state;
    
    return (
      <div style={this.getTabContainerStyles()}>
        {categories.map(category => {
          const isActive = category.id === activeCategory;
          const itemCount = this.getCategoryItemCount(category.id);
          
          return (
            <button
              key={category.id}
              style={this.getTabStyles(category, isActive)}
              onClick={() => this.handleCategoryChange(category.id)}
            >
              {showCategoryIcons && category.icon && (
                <span style={{ fontSize: theme.typography.fontSize.md }}>
                  {category.icon}
                </span>
              )}
              
              <Text
                theme={theme}
                variant="body2"
                weight="medium"
                color="inherit"
              >
                {category.name}
              </Text>
              
              {showItemCounts && (
                <span style={{
                  background: isActive ? 
                    (theme.colors.text.inverse || '#ffffff') : 
                    theme.colors.background.secondary,
                  color: isActive ? 
                    theme.colors.text.primary : 
                    theme.colors.text.secondary,
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  borderRadius: theme.radius.sm,
                  fontSize: theme.typography.fontSize.xs,
                  fontWeight: theme.typography.fontWeight.semibold
                }}>
                  {itemCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  };

  /**
   * Render feature card
   */
  private renderFeatureCard = (item: ITabbedFeatureItem): React.ReactNode => {
    const { theme, showIcons, showImages, showTags, showBadges } = this.props;
    
    return (
      <div
        key={item.id}
        style={{
          padding: theme.spacing.lg,
          borderRadius: theme.radius.lg,
          backgroundColor: theme.colors.background.primary,
          border: `1px solid ${theme.colors.border.primary}`,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden',
          ':hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)'
          }
        }}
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
    const filteredItems = this.getFilteredItems();

    // Generate styles
    const sectionStyles = this.getSectionStyles();
    const containerStyles = this.getContainerStyles();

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
        
        {/* Container */}
        <div style={containerStyles}>
          {/* Category Tabs */}
          {this.renderCategoryTabs()}
          
          {/* Content */}
          <div style={this.getContentContainerStyles()}>
            {filteredItems.length > 0 ? (
              <div style={this.getGridStyles()}>
                {filteredItems.map(item => 
                  this.renderFeatureCard(item)
                )}
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: theme.spacing.xl
              }}>
                <Text
                  theme={theme}
                  variant="body1"
                  color="tertiary"
                >
                  No features found in this category.
                </Text>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
}

export default TabbedFeatureSection;
