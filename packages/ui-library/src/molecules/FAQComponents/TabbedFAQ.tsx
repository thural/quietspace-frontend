/**
 * Tabbed FAQ Component
 * 
 * Enterprise-grade tabbed FAQ with category organization,
 * smooth transitions, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createFAQStyles,
  createFAQItemStyles,
  createFAQCategoryStyles
} from './styles/FAQComponents.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * FAQ Category
 */
export interface ITabbedFAQCategory {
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
 * FAQ Item
 */
export interface ITabbedFAQItem {
  /** Item ID */
  id: string;
  /** Item question */
  question: string;
  /** Item answer */
  answer: string;
  /** Item category ID */
  categoryId: string;
  /** Item tags */
  tags?: string[];
  /** Item popularity */
  popularity?: number;
}

/**
 * Tabbed FAQ Props
 */
export interface ITabbedFAQProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** FAQ items */
  items: ITabbedFAQItem[];
  
  /** FAQ categories */
  categories: ITabbedFAQCategory[];
  
  /** FAQ title */
  title?: string;
  
  /** FAQ subtitle */
  subtitle?: string;
  
  /** Default active category */
  defaultActiveCategory?: string;
  
  /** Show category icons */
  showCategoryIcons?: boolean;
  
  /** Show category descriptions */
  showCategoryDescriptions?: boolean;
  
  /** Show item counts */
  showItemCounts?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show popularity */
  showPopularity?: boolean;
  
  /** Tab position */
  tabPosition?: 'top' | 'left' | 'right';
  
  /** FAQ size */
  size?: 'sm' | 'md' | 'lg';
  
  /** FAQ variant */
  variant?: 'default' | 'bordered' | 'pills';
  
  /** Animation duration */
  animationDuration?: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On category change */
  onCategoryChange?: (categoryId: string) => void;
  
  /** On item click */
  onItemClick?: (item: ITabbedFAQItem) => void;
}

/**
 * Tabbed FAQ Component
 * 
 * A comprehensive tabbed FAQ that provides category organization,
 * smooth transitions, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class TabbedFAQ extends React.PureComponent<ITabbedFAQProps, { 
  activeCategory: string;
  expandedItems: Set<string>;
}> {
  static defaultProps: Partial<ITabbedFAQProps> = {
    showCategoryIcons: true,
    showCategoryDescriptions: false,
    showItemCounts: true,
    showTags: false,
    showPopularity: false,
    tabPosition: 'top',
    size: 'md',
    variant: 'default',
    animationDuration: 300,
    testId: 'tabbed-faq'
  };

  /**
   * Component state
   */
  public state = {
    activeCategory: this.props.defaultActiveCategory || '',
    expandedItems: new Set<string>()
  };

  /**
   * Component did mount - set initial active category
   */
  public componentDidMount(): void => {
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
   * Handle item toggle
   */
  private handleItemToggle = (item: ITabbedFAQItem): void => {
    const { expandedItems } = this.state;
    
    let newExpandedItems: Set<string>;
    
    if (expandedItems.has(item.id)) {
      newExpandedItems = new Set(expandedItems);
      newExpandedItems.delete(item.id);
    } else {
      newExpandedItems = new Set(expandedItems);
      newExpandedItems.add(item.id);
    }
    
    this.setState({ expandedItems: newExpandedItems });
    
    if (this.props.onItemClick) {
      this.props.onItemClick(item);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITabbedFAQProps): boolean => {
    if (!props.theme) {
      console.warn('TabbedFAQ: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('TabbedFAQ: items prop is required and cannot be empty');
      return false;
    }
    
    if (!props.categories || props.categories.length === 0) {
      console.warn('TabbedFAQ: categories prop is required and cannot be empty');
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
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, size, variant, tabPosition } = this.props;
    
    const baseStyles = createFAQStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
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
      ...baseStyles,
      ...layoutStyles[tabPosition || 'top']
    };
  };

  /**
   * Get tab container styles
   */
  private getTabContainerStyles = (): React.CSSProperties => {
    const { theme, tabPosition, variant } = this.props;
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.lg,
      borderBottom: variant === 'bordered' ? `1px solid ${theme.colors.border.primary}` : 'none'
    };
    
    if (tabPosition === 'left' || tabPosition === 'right') {
      baseStyles.flexDirection = 'column';
      baseStyles.marginBottom = 0;
      baseStyles.marginRight = tabPosition === 'left' ? theme.spacing.xl : 0;
      baseStyles.marginLeft = tabPosition === 'right' ? theme.spacing.xl : 0;
      baseStyles.borderBottom = 'none';
      baseStyles.borderRight = tabPosition === 'left' ? `1px solid ${theme.colors.border.primary}` : 'none';
      baseStyles.borderLeft = tabPosition === 'right' ? `1px solid ${theme.colors.border.primary}` : 'none';
    }
    
    return baseStyles;
  };

  /**
   * Get tab styles
   */
  private getTabStyles = (category: ITabbedFAQCategory, isActive: boolean): React.CSSProperties => {
    const { theme, variant, tabPosition } = this.props;
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      borderRadius: variant === 'pills' ? theme.radius.full : theme.radius.md,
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
        flex: 1,
        paddingLeft: tabPosition === 'left' ? 0 : theme.spacing.lg,
        paddingRight: tabPosition === 'right' ? 0 : theme.spacing.lg
      };
    }
    
    return {
      flex: 1
    };
  };

  /**
   * Get item styles
   */
  private getItemStyles = (item: ITabbedFAQItem, isExpanded: boolean): React.CSSProperties => {
    const { theme, variant } = this.props;
    
    return {
      marginBottom: theme.spacing.md,
      border: variant === 'bordered' ? `1px solid ${theme.colors.border.primary}` : 'none',
      borderRadius: theme.radius.md,
      overflow: 'hidden',
      transition: 'all 0.2s ease'
    };
  };

  /**
   * Get item header styles
   */
  private getItemHeaderStyles = (isExpanded: boolean): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.md,
      padding: theme.spacing.lg,
      cursor: 'pointer',
      backgroundColor: isExpanded ? theme.colors.background.secondary : 'transparent',
      transition: 'background-color 0.2s ease',
      ':hover': {
        backgroundColor: theme.colors.background.secondary
      }
    };
  };

  /**
   * Get item content styles
   */
  private getItemContentStyles = (isExpanded: boolean): React.CSSProperties => {
    const { theme, animationDuration } = this.props;
    
    return {
      padding: isExpanded ? `0 ${theme.spacing.lg} ${theme.spacing.lg}` : '0',
      maxHeight: isExpanded ? '500px' : '0',
      opacity: isExpanded ? 1 : 0,
      overflow: 'hidden',
      transition: `all ${animationDuration}ms ease-in-out`
    };
  };

  /**
   * Get filtered items for active category
   */
  private getFilteredItems = (): ITabbedFAQItem[] => {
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
   * Render FAQ item
   */
  private renderFAQItem = (item: ITabbedFAQItem): React.ReactNode => {
    const { theme, showTags, showPopularity } = this.props;
    const { expandedItems } = this.state;
    const isExpanded = expandedItems.has(item.id);
    
    return (
      <div key={item.id} style={this.getItemStyles(item, isExpanded)}>
        {/* Header */}
        <div
          style={this.getItemHeaderStyles(isExpanded)}
          onClick={() => this.handleItemToggle(item)}
        >
          {/* Question */}
          <div style={{ flex: 1 }}>
            <Text
              theme={theme}
              variant="h6"
              weight="semibold"
              color="primary"
              style={{ marginBottom: theme.spacing.sm }}
            >
              {item.question}
            </Text>
            
            {/* Tags and Popularity */}
            {(showTags || showPopularity) && (
              <div style={{
                display: 'flex',
                gap: theme.spacing.sm,
                alignItems: 'center'
              }}>
                {/* Tags */}
                {showTags && item.tags && item.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} style={{
                    background: theme.colors.background.secondary,
                    color: theme.colors.text.secondary,
                    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    borderRadius: theme.radius.sm,
                    fontSize: theme.typography.fontSize.xs
                  }}>
                    {tag}
                  </span>
                ))}
                
                {/* Popularity */}
                {showPopularity && item.popularity && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: theme.spacing.xs
                  }}>
                    <span style={{ fontSize: theme.typography.fontSize.sm }}>🔥</span>
                    <Text
                      theme={theme}
                      variant="caption"
                      color="tertiary"
                    >
                      {item.popularity}
                    </Text>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Expand/Collapse Icon */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '24px',
            height: '24px',
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: `transform ${this.props.animationDuration}ms ease-in-out`,
            color: theme.colors.text.secondary
          }}>
            ▼
          </div>
        </div>
        
        {/* Content */}
        <div style={this.getItemContentStyles(isExpanded)}>
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ lineHeight: 1.6 }}
          >
            {item.answer}
          </Text>
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      title,
      subtitle,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const faqTheme = this.getTheme();
    const filteredItems = this.getFilteredItems();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={containerStyles}
      >
        {/* Header */}
        {(title || subtitle) && (
          <div style={{ marginBottom: theme.spacing.xl }}>
            {title && (
              <Text
                theme={theme}
                variant="h3"
                weight="bold"
                color="primary"
                style={{ marginBottom: theme.spacing.sm }}
              >
                {title}
              </Text>
            )}
            {subtitle && (
              <Text
                theme={theme}
                variant="body1"
                color="secondary"
              >
                {subtitle}
              </Text>
            )}
          </div>
        )}
        
        {/* Category Tabs */}
        {this.renderCategoryTabs()}
        
        {/* Content */}
        <div style={this.getContentContainerStyles()}>
          {filteredItems.length > 0 ? (
            filteredItems.map(item => 
              this.renderFAQItem(item)
            )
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
                No items found in this category.
              </Text>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default TabbedFAQ;
