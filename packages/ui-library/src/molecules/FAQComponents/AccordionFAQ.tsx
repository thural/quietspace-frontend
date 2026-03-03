/**
 * Accordion FAQ Component
 * 
 * Enterprise-grade enhanced accordion FAQ with smooth animations,
 * multiple selection modes, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createFAQStyles,
  createFAQItemStyles,
  createFAQAccordionStyles
} from './styles/FAQComponents.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * FAQ Item
 */
export interface IAccordionFAQItem {
  /** Item ID */
  id: string;
  /** Item question */
  question: string;
  /** Item answer */
  answer: string;
  /** Item category */
  category?: string;
  /** Item tags */
  tags?: string[];
  /** Item expanded state */
  expanded?: boolean;
  /** On toggle handler */
  onToggle?: (item: IAccordionFAQItem) => void;
}

/**
 * Accordion FAQ Props
 */
export interface IAccordionFAQProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** FAQ items */
  items: IAccordionFAQItem[];
  
  /** FAQ title */
  title?: string;
  
  /** FAQ subtitle */
  subtitle?: string;
  
  /** Allow multiple items to be expanded */
  allowMultiple?: boolean;
  
  /** Default expanded items */
  defaultExpanded?: string[];
  
  /** Animation duration */
  animationDuration?: number;
  
  /** Show category badges */
  showCategories?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show expand/collapse all */
  showExpandAll?: boolean;
  
  /** FAQ size */
  size?: 'sm' | 'md' | 'lg';
  
  /** FAQ variant */
  variant?: 'default' | 'bordered' | 'elevated';
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Custom expand icon */
  expandIcon?: React.ReactNode;
  
  /** Custom collapse icon */
  collapseIcon?: React.ReactNode;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On item toggle */
  onItemToggle?: (item: IAccordionFAQItem, expanded: boolean) => void;
  
  /** On expand all */
  onExpandAll?: () => void;
  
  /** On collapse all */
  onCollapseAll?: () => void;
}

/**
 * Accordion FAQ Component
 * 
 * A comprehensive accordion FAQ that provides smooth animations,
 * multiple selection modes, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class AccordionFAQ extends React.PureComponent<IAccordionFAQProps, { 
  expandedItems: Set<string>;
}> {
  static defaultProps: Partial<IAccordionFAQProps> = {
    allowMultiple: false,
    defaultExpanded: [],
    animationDuration: 300,
    showCategories: true,
    showTags: false,
    showExpandAll: true,
    size: 'md',
    variant: 'default',
    iconPosition: 'right',
    testId: 'accordion-faq'
  };

  /**
   * Component state
   */
  public state = {
    expandedItems: new Set(this.props.defaultExpanded || [])
  };

  /**
   * Component did mount - set initial expanded items
   */
  public componentDidMount(): void => {
    this.syncExpandedItems();
  }

  /**
   * Component did update - sync with props
   */
  public componentDidUpdate(prevProps: IAccordionFAQProps): void => {
    if (prevProps.items !== this.props.items) {
      this.syncExpandedItems();
    }
  }

  /**
   * Sync expanded items with props
   */
  private syncExpandedItems = (): void => {
    const expandedItems = new Set<string>();
    
    this.props.items.forEach(item => {
      if (item.expanded) {
        expandedItems.add(item.id);
      }
    });
    
    this.setState({ expandedItems });
  };

  /**
   * Handle item toggle
   */
  private handleItemToggle = (item: IAccordionFAQItem): void => {
    const { allowMultiple, onItemToggle } = this.props;
    const { expandedItems } = this.state;
    
    let newExpandedItems: Set<string>;
    
    if (allowMultiple) {
      // Toggle individual item
      newExpandedItems = new Set(expandedItems);
      if (newExpandedItems.has(item.id)) {
        newExpandedItems.delete(item.id);
      } else {
        newExpandedItems.add(item.id);
      }
    } else {
      // Single item mode - collapse all others, expand this one
      newExpandedItems = new Set([item.id]);
    }
    
    this.setState({ expandedItems: newExpandedItems });
    
    const isExpanded = newExpandedItems.has(item.id);
    
    if (onItemToggle) {
      onItemToggle(item, isExpanded);
    }
    
    if (item.onToggle) {
      item.onToggle(item);
    }
  };

  /**
   * Handle expand all
   */
  private handleExpandAll = (): void => {
    const { onExpandAll } = this.props;
    
    const allItemIds = this.props.items.map(item => item.id);
    this.setState({ expandedItems: new Set(allItemIds) });
    
    if (onExpandAll) {
      onExpandAll();
    }
  };

  /**
   * Handle collapse all
   */
  private handleCollapseAll = (): void => {
    const { onCollapseAll } = this.props;
    
    this.setState({ expandedItems: new Set() });
    
    if (onCollapseAll) {
      onCollapseAll();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IAccordionFAQProps): boolean => {
    if (!props.theme) {
      console.warn('AccordionFAQ: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('AccordionFAQ: items prop is required and cannot be empty');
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
    const { theme, size, variant } = this.props;
    
    const baseStyles = createFAQStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        backgroundColor: theme.colors.background.primary
      },
      bordered: {
        backgroundColor: theme.colors.background.primary,
        border: `1px solid ${theme.colors.border.primary}`,
        borderRadius: theme.radius.lg
      },
      elevated: {
        backgroundColor: theme.colors.background.primary,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[variant || 'default']
    };
  };

  /**
   * Get item styles
   */
  private getItemStyles = (item: IAccordionFAQItem, isExpanded: boolean): React.CSSProperties => {
    const { theme, variant, iconPosition } = this.props;
    
    const baseStyles = createFAQItemStyles(theme, {
      size: this.props.size || 'md',
      variant: variant || 'default'
    });
    
    return {
      ...baseStyles,
      marginBottom: theme.spacing.md,
      border: variant === 'bordered' ? `1px solid ${theme.colors.border.primary}` : 'none',
      borderRadius: theme.radius.md,
      overflow: 'hidden',
      transition: 'all 0.2s ease'
    };
  };

  /**
   * Get header styles
   */
  private getHeaderStyles = (isExpanded: boolean): React.CSSProperties => {
    const { theme, iconPosition } = this.props;
    
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: iconPosition === 'left' ? 'flex-start' : 'space-between',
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
   * Get content styles
   */
  private getContentStyles = (isExpanded: boolean): React.CSSProperties => {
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
   * Get icon styles
   */
  private getIconStyles = (isExpanded: boolean): React.CSSProperties => {
    const { theme, animationDuration } = this.props;
    
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '24px',
      height: '24px',
      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: `transform ${animationDuration}ms ease-in-out`,
      color: theme.colors.text.secondary
    };
  };

  /**
   * Render expand/collapse all buttons
   */
  private renderExpandCollapseButtons = (): React.ReactNode => {
    const { theme, showExpandAll, allowMultiple } = this.props;
    const { expandedItems } = this.state;
    
    if (!showExpandAll || !allowMultiple) return null;
    
    const allExpanded = expandedItems.size === this.props.items.length;
    
    return (
      <div style={{
        display: 'flex',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.lg
      }}>
        <Button
          theme={theme}
          variant="outline"
          size="sm"
          onClick={this.handleExpandAll}
          disabled={allExpanded}
        >
          Expand All
        </Button>
        
        <Button
          theme={theme}
          variant="outline"
          size="sm"
          onClick={this.handleCollapseAll}
          disabled={expandedItems.size === 0}
        >
          Collapse All
        </Button>
      </div>
    );
  };

  /**
   * Render FAQ item
   */
  private renderFAQItem = (item: IAccordionFAQItem): React.ReactNode => {
    const { theme, showCategories, showTags, iconPosition, expandIcon, collapseIcon } = this.props;
    const { expandedItems } = this.state;
    const isExpanded = expandedItems.has(item.id);
    
    return (
      <div key={item.id} style={this.getItemStyles(item, isExpanded)}>
        {/* Header */}
        <div
          style={this.getHeaderStyles(isExpanded)}
          onClick={() => this.handleItemToggle(item)}
        >
          {/* Left Content */}
          <div style={{ flex: 1 }}>
            {/* Question */}
            <Text
              theme={theme}
              variant="h6"
              weight="semibold"
              color="primary"
              style={{ marginBottom: theme.spacing.sm }}
            >
              {item.question}
            </Text>
            
            {/* Category and Tags */}
            {(showCategories || showTags) && (
              <div style={{
                display: 'flex',
                gap: theme.spacing.sm,
                flexWrap: 'wrap'
              }}>
                {/* Category */}
                {showCategories && item.category && (
                  <span style={{
                    background: theme.colors.brand?.['500'] || '#3b82f6',
                    color: theme.colors.text.inverse || '#ffffff',
                    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    borderRadius: theme.radius.sm,
                    fontSize: theme.typography.fontSize.xs,
                    fontWeight: theme.typography.fontWeight.semibold
                  }}>
                    {item.category}
                  </span>
                )}
                
                {/* Tags */}
                {showTags && item.tags && item.tags.map((tag, index) => (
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
              </div>
            )}
          </div>
          
          {/* Icon */}
          {iconPosition === 'right' && (
            <div style={this.getIconStyles(isExpanded)}>
              {isExpanded ? (collapseIcon || '▼') : (expandIcon || '▶')}
            </div>
          )}
        </div>
        
        {/* Content */}
        <div style={this.getContentStyles(isExpanded)}>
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
        
        {/* Expand/Collapse Buttons */}
        {this.renderExpandCollapseButtons()}
        
        {/* FAQ Items */}
        <div>
          {this.props.items.map(item => 
            this.renderFAQItem(item)
          )}
        </div>
      </div>
    );
  }
}

export default AccordionFAQ;
