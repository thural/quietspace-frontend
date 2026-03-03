/**
 * Searchable FAQ Component
 * 
 * Enterprise-grade searchable FAQ with real-time filtering,
 * highlighting, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createFAQStyles,
  createFAQItemStyles,
  createFAQSearchStyles
} from './styles/FAQComponents.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';

/**
 * FAQ Item
 */
export interface ISearchableFAQItem {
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
  /** Item keywords */
  keywords?: string[];
  /** Item popularity */
  popularity?: number;
}

/**
 * Searchable FAQ Props
 */
export interface ISearchableFAQProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** FAQ items */
  items: ISearchableFAQItem[];
  
  /** FAQ title */
  title?: string;
  
  /** FAQ subtitle */
  subtitle?: string;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Search value */
  searchValue?: string;
  
  /** Default search value */
  defaultSearchValue?: string;
  
  /** Show search suggestions */
  showSuggestions?: boolean;
  
  /** Show category filters */
  showCategoryFilters?: boolean;
  
  /** Show tag filters */
  showTagFilters?: boolean;
  
  /** Show popularity */
  showPopularity?: boolean;
  
  /** Show result count */
  showResultCount?: boolean;
  
  /** Highlight matches */
  highlightMatches?: boolean;
  
  /** Search debounce time */
  searchDebounce?: number;
  
  /** Max results */
  maxResults?: number;
  
  /** FAQ size */
  size?: 'sm' | 'md' | 'lg';
  
  /** FAQ variant */
  variant?: 'default' | 'bordered' | 'cards';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On search change */
  onSearchChange?: (value: string, results: ISearchableFAQItem[]) => void;
  
  /** On item click */
  onItemClick?: (item: ISearchableFAQItem) => void;
  
  /** On clear search */
  onClearSearch?: () => void;
}

/**
 * Searchable FAQ Component
 * 
 * A comprehensive searchable FAQ that provides real-time filtering,
 * highlighting, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class SearchableFAQ extends React.PureComponent<ISearchableFAQProps, { 
  searchValue: string;
  expandedItems: Set<string>;
  debouncedSearchValue: string;
}> {
  static defaultProps: Partial<ISearchableFAQProps> = {
    searchPlaceholder: 'Search FAQ...',
    showSuggestions: true,
    showCategoryFilters: true,
    showTagFilters: false,
    showPopularity: false,
    showResultCount: true,
    highlightMatches: true,
    searchDebounce: 300,
    size: 'md',
    variant: 'default',
    testId: 'searchable-faq'
  };

  /**
   * Component state
   */
  public state = {
    searchValue: this.props.defaultSearchValue || '',
    expandedItems: new Set<string>(),
    debouncedSearchValue: this.props.defaultSearchValue || ''
  };

  private debounceTimer: NodeJS.Timeout | null = null;

  /**
   * Component did mount - set initial search value
   */
  public componentDidMount(): void {
    if (this.props.searchValue) {
      this.setState({ searchValue: this.props.searchValue });
    }
  }

  /**
   * Component did update - sync with props
   */
  public componentDidUpdate(prevProps: ISearchableFAQProps): void {
    if (prevProps.searchValue !== this.props.searchValue && this.props.searchValue !== undefined) {
      this.setState({ searchValue: this.props.searchValue });
    }
  }

  /**
   * Component will unmount - cleanup debounce timer
   */
  public componentWillUnmount(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  }

  /**
   * Handle search change with debouncing
   */
  private handleSearchChange = (value: string): void => {
    this.setState({ searchValue: value });
    
    // Clear existing timer
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    
    // Set new timer
    this.debounceTimer = setTimeout(() => {
      this.setState({ debouncedSearchValue: value });
    }, this.props.searchDebounce);
  };

  /**
   * Handle search submit
   */
  private handleSearchSubmit = (): void => {
    const { searchValue } = this.state;
    this.setState({ debouncedSearchValue: searchValue });
  };

  /**
   * Handle clear search
   */
  private handleClearSearch = (): void => {
    this.setState({ searchValue: '', debouncedSearchValue: '' });
    
    if (this.props.onClearSearch) {
      this.props.onClearSearch();
    }
  };

  /**
   * Handle item toggle
   */
  private handleItemToggle = (item: ISearchableFAQItem): void => {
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
  private validateProps = (props: ISearchableFAQProps): boolean => {
    if (!props.theme) {
      console.warn('SearchableFAQ: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('SearchableFAQ: items prop is required and cannot be empty');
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
      cards: {
        backgroundColor: theme.colors.background.primary,
        gap: theme.spacing.lg
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[variant || 'default']
    };
  };

  /**
   * Get search container styles
   */
  private getSearchContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      marginBottom: theme.spacing.xl,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.md
    };
  };

  /**
   * Get item styles
   */
  private getItemStyles = (item: ISearchableFAQItem, isExpanded: boolean): React.CSSProperties => {
    const { theme, variant } = this.props;
    
    if (variant === 'cards') {
      return {
        background: theme.colors.background.primary,
        border: `1px solid ${theme.colors.border.primary}`,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        marginBottom: 0,
        transition: 'all 0.2s ease',
        ':hover': {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }
      };
    }
    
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
    const { theme } = this.props;
    
    return {
      padding: isExpanded ? `0 ${theme.spacing.lg} ${theme.spacing.lg}` : '0',
      maxHeight: isExpanded ? '500px' : '0',
      opacity: isExpanded ? 1 : 0,
      overflow: 'hidden',
      transition: 'all 0.3s ease-in-out'
    };
  };

  /**
   * Get unique categories
   */
  private getUniqueCategories = (): string[] => {
    const { items } = this.props;
    const categories = new Set<string>();
    
    items.forEach(item => {
      if (item.category) {
        categories.add(item.category);
      }
    });
    
    return Array.from(categories).sort();
  };

  /**
   * Get unique tags
   */
  private getUniqueTags = (): string[] => {
    const { items } = this.props;
    const tags = new Set<string>();
    
    items.forEach(item => {
      if (item.tags) {
        item.tags.forEach(tag => tags.add(tag));
      }
    });
    
    return Array.from(tags).sort();
  };

  /**
   * Filter items based on search
   */
  private getFilteredItems = (): ISearchableFAQItem[] => {
    const { items, maxResults } = this.props;
    const { debouncedSearchValue } = this.state;
    
    if (!debouncedSearchValue.trim()) {
      return maxResults ? items.slice(0, maxResults) : items;
    }
    
    const searchTerms = debouncedSearchValue.toLowerCase().split(' ').filter(term => term.length > 0);
    
    const filtered = items.filter(item => {
      const searchableText = [
        item.question,
        item.answer,
        item.category || '',
        ...(item.tags || []),
        ...(item.keywords || [])
      ].join(' ').toLowerCase();
      
      return searchTerms.every(term => searchableText.includes(term));
    });
    
    // Sort by relevance (exact matches first, then by popularity)
    filtered.sort((a, b) => {
      const aScore = this.getRelevanceScore(a, debouncedSearchValue);
      const bScore = this.getRelevanceScore(b, debouncedSearchValue);
      return bScore - aScore;
    });
    
    return maxResults ? filtered.slice(0, maxResults) : filtered;
  };

  /**
   * Get relevance score for sorting
   */
  private getRelevanceScore = (item: ISearchableFAQItem, searchValue: string): number => {
    const searchLower = searchValue.toLowerCase();
    let score = 0;
    
    // Exact match in question
    if (item.question.toLowerCase().includes(searchLower)) {
      score += 10;
    }
    
    // Exact match in answer
    if (item.answer.toLowerCase().includes(searchLower)) {
      score += 5;
    }
    
    // Category match
    if (item.category && item.category.toLowerCase().includes(searchLower)) {
      score += 3;
    }
    
    // Tag match
    if (item.tags) {
      item.tags.forEach(tag => {
        if (tag.toLowerCase().includes(searchLower)) {
          score += 2;
        }
      });
    }
    
    // Popularity bonus
    if (item.popularity) {
      score += item.popularity * 0.1;
    }
    
    return score;
  };

  /**
   * Highlight text
   */
  private highlightText = (text: string, searchValue: string): React.ReactNode => {
    if (!this.props.highlightMatches || !searchValue.trim()) {
      return text;
    }
    
    const searchLower = searchValue.toLowerCase();
    const textLower = text.toLowerCase();
    const index = textLower.indexOf(searchLower);
    
    if (index === -1) {
      return text;
    }
    
    const before = text.substring(0, index);
    const match = text.substring(index, index + searchValue.length);
    const after = text.substring(index + searchValue.length);
    
    return (
      <>
        {before}
        <span style={{
          backgroundColor: this.props.theme.colors.semantic?.warning || '#f59e0b',
          color: this.props.theme.colors.text.primary,
          padding: '0 2px',
          borderRadius: '2px'
        }}>
          {match}
        </span>
        {after}
      </>
    );
  };

  /**
   * Render search section
   */
  private renderSearchSection = (): React.ReactNode => {
    const { theme, searchPlaceholder } = this.props;
    const { searchValue } = this.state;
    
    return (
      <div style={this.getSearchContainerStyles()}>
        {/* Search Input */}
        <div style={{ position: 'relative' }}>
          <Input
            theme={theme}
            value={searchValue}
            placeholder={searchPlaceholder}
            onChange={this.handleSearchChange}
            onKeyPress={(e) => e.key === 'Enter' && this.handleSearchSubmit()}
            style={{
              paddingLeft: `calc(${theme.typography.fontSize.lg} + ${theme.spacing.lg})`,
              paddingRight: searchValue ? `calc(${theme.typography.fontSize.lg} + ${theme.spacing.xl})` : theme.spacing.lg
            }}
          />
          
          {/* Search Icon */}
          <div style={{
            position: 'absolute',
            left: theme.spacing.md,
            top: '50%',
            transform: 'translateY(-50%)',
            color: theme.colors.text.tertiary,
            pointerEvents: 'none'
          }}>
            🔍
          </div>
          
          {/* Clear Button */}
          {searchValue && (
            <Button
              theme={theme}
              variant="ghost"
              size="sm"
              onClick={this.handleClearSearch}
              style={{
                position: 'absolute',
                right: theme.spacing.sm,
                top: '50%',
                transform: 'translateY(-50%)',
                padding: theme.spacing.xs,
                minWidth: 'auto'
              }}
            >
              ×
            </Button>
          )}
        </div>
        
        {/* Filters */}
        {(this.props.showCategoryFilters || this.props.showTagFilters) && (
          <div style={{
            display: 'flex',
            gap: theme.spacing.md,
            flexWrap: 'wrap'
          }}>
            {/* Category Filters */}
            {this.props.showCategoryFilters && (
              <div style={{
                display: 'flex',
                gap: theme.spacing.sm,
                alignItems: 'center'
              }}>
                <Text
                  theme={theme}
                  variant="body2"
                  color="secondary"
                >
                  Category:
                </Text>
                {this.getUniqueCategories().map(category => (
                  <Button
                    key={category}
                    theme={theme}
                    variant="outline"
                    size="sm"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            )}
            
            {/* Tag Filters */}
            {this.props.showTagFilters && (
              <div style={{
                display: 'flex',
                gap: theme.spacing.sm,
                alignItems: 'center'
              }}>
                <Text
                  theme={theme}
                  variant="body2"
                  color="secondary"
                >
                  Tags:
                </Text>
                {this.getUniqueTags().slice(0, 5).map(tag => (
                  <Button
                    key={tag}
                    theme={theme}
                    variant="outline"
                    size="sm"
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render result count
   */
  private renderResultCount = (): React.ReactNode => {
    const { theme } = this.props;
    const filteredItems = this.getFilteredItems();
    
    if (!this.props.showResultCount) return null;
    
    return (
      <Text
        theme={theme}
        variant="body2"
        color="secondary"
        style={{ marginBottom: theme.spacing.lg }}
      >
        Found {filteredItems.length} result{filteredItems.length !== 1 ? 's' : ''}
      </Text>
    );
  };

  /**
   * Render FAQ item
   */
  private renderFAQItem = (item: ISearchableFAQItem): React.ReactNode => {
    const { theme, showTags, showPopularity } = this.props;
    const { expandedItems, debouncedSearchValue } = this.state;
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
              {this.highlightText(item.question, debouncedSearchValue)}
            </Text>
            
            {/* Category, Tags, and Popularity */}
            {(item.category || showTags || showPopularity) && (
              <div style={{
                display: 'flex',
                gap: theme.spacing.sm,
                alignItems: 'center',
                flexWrap: 'wrap'
              }}>
                {/* Category */}
                {item.category && (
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
            transition: 'transform 0.3s ease-in-out',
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
            {this.highlightText(item.answer, debouncedSearchValue)}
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
        
        {/* Search Section */}
        {this.renderSearchSection()}
        
        {/* Result Count */}
        {this.renderResultCount()}
        
        {/* FAQ Items */}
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
              No results found for your search.
            </Text>
          </div>
        )}
      </div>
    );
  }
}

export default SearchableFAQ;
