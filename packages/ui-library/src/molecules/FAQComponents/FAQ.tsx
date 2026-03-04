/**
 * FAQ Component
 * 
 * Enterprise-grade FAQ component with accordion Q&A sections,
 * search functionality, and comprehensive filtering.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IFAQProps, 
  IFAQState,
  FAQItem,
  FAQCategory,
  FAQVariant,
  FAQSize,
  FAQSearchMode
} from './interfaces/FAQComponents.types';
import {
  createFAQStyles,
  createFAQItemStyles,
  createFAQSearchStyles,
  createFAQCategoryStyles,
  createFAQAccordionStyles
} from './styles/FAQComponents.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';
import LoadingState from '../LoadingState/LoadingState';

/**
 * FAQ Component
 * 
 * A comprehensive FAQ component that provides accordion Q&A sections,
 * search functionality, category filtering, and interactive features.
 * Follows atomic design principles as a molecule component.
 */
export class FAQ extends React.PureComponent<IFAQProps, IFAQState> {
  static defaultProps: Partial<IFAQProps> = {
    variant: 'default',
    size: 'md',
    config: {
      showSearch: true,
      showCategories: true,
      showTags: false,
      showHelpfulVoting: true,
      showViewCounts: false,
      showAuthors: false,
      showLastUpdated: false,
      showExpandAll: false,
      showCollapseAll: false,
      allowMultipleOpen: true,
      autoCloseOthers: false,
      searchMode: 'debounced',
      searchDebounce: 300,
      searchPlaceholder: 'Search FAQ...',
      highlightSearchTerms: true,
      sortBy: 'relevance',
      sortOrder: 'asc',
      collapsibleCategories: true
    },
    testId: 'faq'
  };

  private searchTimeout: NodeJS.Timeout | null = null;

  constructor(props: IFAQProps) {
    super(props);
    
    this.state = {
      searchQuery: '',
      searchResults: [],
      expandedItems: new Set(),
      expandedCategories: new Set(),
      activeCategory: undefined,
      isSearchActive: false,
      votingState: new Map(),
      isLoading: false
    };
  }

  /**
   * Component did mount - initialize state
   */
  public componentDidMount(): void {
    this.initializeState();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IFAQProps): void => {
    if (prevProps.items !== this.props.items) {
      this.initializeState();
    }
  }

  /**
   * Component will unmount - cleanup
   */
  public componentWillUnmount(): void {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }

  /**
   * Initialize component state
   */
  private initializeState = (): void => {
    const { config, categories } = this.props;
    
    // Expand all categories by default if configured
    if (config?.showCategories && categories) {
      const expandedCategories = new Set(
        categories.map(cat => cat.id)
      );
      this.setState({ expandedCategories });
    }
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (query: string): void => {
    this.setState({ searchQuery: query });
    
    const { config } = this.props;
    
    if (config?.searchMode === 'instant') {
      this.performSearch(query);
    } else if (config?.searchMode === 'debounced') {
      // Debounce search
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout);
      }
      
      this.searchTimeout = setTimeout(() => {
        this.performSearch(query);
      }, config?.searchDebounce || 300);
    }
  };

  /**
   * Perform search operation
   */
  private performSearch = (query: string): void => {
    if (!query.trim()) {
      this.setState({ 
        searchResults: [], 
        isSearchActive: false 
      });
      return;
    }
    
    const results = this.searchItems(query);
    this.setState({ 
      searchResults: results,
      isSearchActive: true 
    });
    
    if (this.props.onSearch) {
      this.props.onSearch(query);
    }
  };

  /**
   * Search items recursively
   */
  private searchItems = (query: string): FAQItem[] => {
    const results: FAQItem[] = [];
    const lowerQuery = query.toLowerCase();
    
    const searchRecursive = (items: FAQItem[]): void => {
      items.forEach(item => {
        if (item.type === 'question' && 
            (item.title.toLowerCase().includes(lowerQuery) ||
             (typeof item.content === 'string' && item.content.toLowerCase().includes(lowerQuery)))) {
          results.push(item);
        }
        
        if (item.children) {
          searchRecursive(item.children);
        }
      });
    };
    
    searchRecursive(this.props.items);
    
    // Sort results by relevance
    return results.sort((a, b) => {
      const aScore = this.calculateRelevanceScore(a, lowerQuery);
      const bScore = this.calculateRelevanceScore(b, lowerQuery);
      return bScore - aScore;
    });
  };

  /**
   * Calculate relevance score for search results
   */
  private calculateRelevanceScore = (item: FAQItem, query: string): number => {
    let score = 0;
    
    // Title match
    if (item.title.toLowerCase().includes(query)) {
      score += 10;
    }
    
    // Content match
    if (typeof item.content === 'string' && item.content.toLowerCase().includes(query)) {
      score += 5;
    }
    
    // Category match
    if (item.category && item.category.toLowerCase().includes(query)) {
      score += 3;
    }
    
    // Tag match
    if (item.tags) {
      item.tags.forEach(tag => {
        if (tag.toLowerCase().includes(query)) {
          score += 2;
        }
      });
    }
    
    return score;
  };

  /**
   * Handle search clear
   */
  private handleSearchClear = (): void => {
    this.setState({ 
      searchQuery: '', 
      searchResults: [], 
      isSearchActive: false 
    });
    
    if (this.props.onSearch) {
      this.props.onSearch('');
    }
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: FAQItem): void => {
    const { onItemClick, config } = this.props;
    const { expandedItems } = this.state;
    
    // Toggle item expansion
    if (expandedItems.has(item.id)) {
      this.handleItemCollapse(item);
    } else {
      this.handleItemExpand(item);
    }
    
    // Call callback
    if (onItemClick) {
      onItemClick(item);
    }
  };

  /**
   * Handle item expand
   */
  private handleItemExpand = (item: FAQItem): void => {
    const { onItemExpand, config } = this.props;
    const { expandedItems } = this.state;
    
    let newExpanded = new Set(expandedItems);
    
    // Auto close others if configured
    if (config?.autoCloseOthers) {
      newExpanded = new Set([item.id]);
    } else {
      newExpanded.add(item.id);
    }
    
    this.setState({ expandedItems: newExpanded });
    
    if (onItemExpand) {
      onItemExpand(item);
    }
  };

  /**
   * Handle item collapse
   */
  private handleItemCollapse = (item: FAQItem): void => {
    const { onItemCollapse } = this.props;
    
    this.setState(prevState => {
      const newExpanded = new Set(prevState.expandedItems);
      newExpanded.delete(item.id);
      return { expandedItems: newExpanded };
    });
    
    if (onItemCollapse) {
      onItemCollapse(item);
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (category: FAQCategory): void => {
    const { onCategoryClick } = this.props;
    const { expandedCategories } = this.state;
    
    // Toggle category expansion
    if (expandedCategories.has(category.id)) {
      this.setState(prevState => {
        const newExpanded = new Set(prevState.expandedCategories);
        newExpanded.delete(category.id);
        return { expandedCategories: newExpanded };
      });
    } else {
      this.setState(prevState => ({
        expandedCategories: new Set([...prevState.expandedCategories, category.id])
      }));
    }
    
    // Set active category
    this.setState({ activeCategory: category.id });
    
    if (onCategoryClick) {
      onCategoryClick(category);
    }
  };

  /**
   * Handle helpful vote
   */
  private handleHelpfulVote = (item: FAQItem, helpful: boolean): void => {
    const { onHelpfulVote } = this.props;
    
    // Update voting state
    this.setState(prevState => ({
      votingState: new Map(prevState.votingState.set(item.id, helpful))
    }));
    
    if (onHelpfulVote) {
      onHelpfulVote(item, helpful);
    }
  };

  /**
   * Handle expand all
   */
  private handleExpandAll = (): void => {
    const allItemIds = this.props.items
      .filter(item => item.type === 'question')
      .map(item => item.id);
    
    this.setState({ expandedItems: new Set(allItemIds) });
  };

  /**
   * Handle collapse all
   */
  private handleCollapseAll = (): void => {
    this.setState({ expandedItems: new Set() });
  };

  /**
   * Filter items by category
   */
  private filterItemsByCategory = (items: FAQItem[], categoryId?: string): FAQItem[] => {
    if (!categoryId) return items;
    
    return items.filter(item => item.category === categoryId);
  };

  /**
   * Sort items
   */
  private sortItems = (items: FAQItem[]): FAQItem[] => {
    const { config } = this.props;
    
    if (!config?.sortBy) return items;
    
    return [...items].sort((a, b) => {
      let comparison = 0;
      
      switch (config.sortBy) {
        case 'relevance':
          comparison = 0; // Keep original order
          break;
        case 'popularity':
          comparison = (b.helpfulVotes || 0) - (a.helpfulVotes || 0);
          break;
        case 'recent':
          comparison = new Date(b.lastUpdated || 0).getTime() - new Date(a.lastUpdated || 0).getTime();
          break;
        case 'alphabetical':
          comparison = a.title.localeCompare(b.title);
          break;
      }
      
      return config.sortOrder === 'desc' ? -comparison : comparison;
    });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IFAQProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('FAQ: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('FAQ component requires a theme prop');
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
   * Render FAQ item
   */
  private renderFAQItem = (item: FAQItem): React.ReactNode => {
    const { theme, config, variant, size } = this.props;
    const { expandedItems, votingState } = this.state;
    
    const isExpanded = expandedItems.has(item.id);
    const hasVoted = votingState.has(item.id);
    const votedHelpful = votingState.get(item.id);
    
    const itemStyles = createFAQItemStyles(theme, {
      type: item.type,
      expanded: isExpanded,
      featured: item.featured,
      pinned: item.pinned,
      showHelpfulVoting: config?.showHelpfulVoting,
      showViewCounts: config?.showViewCounts,
      showAuthors: config?.showAuthors,
      showTags: config?.showTags
    });
    
    return (
      <Container key={item.id} variant="default" className={itemStyles}>
        {/* Question Header */}
        <Container 
          variant="default"
          className="faq-question"
          onClick={() => this.handleItemClick(item)}
        >
          <Container variant="default" className="question-content">
            <Text variant="h3" className="question-title">{item.title}</Text>
            {item.featured && <Text variant="body2" style={{ color: theme.colors.brand?.['500'] }}>⭐</Text>}
            {item.pinned && <Text variant="body2" style={{ color: theme.colors.semantic?.warning }}>📌</Text>}
          </Container>
          <Text variant="body2" className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
            ▼
          </Text>
        </Container>
        
        {/* Answer Content */}
        {isExpanded && (
          <Container variant="default" className="faq-answer">
            <Container variant="default" className="answer-content">
              {typeof item.content === 'string' ? (
                <Text theme={theme} variant="body1">
                  {item.content}
                </Text>
              ) : (
                item.content
              )}
            </Container>
            
            {/* Metadata */}
            <Container variant="default" className="faq-metadata">
              {config?.showAuthors && item.author && (
                <Container variant="default" className="metadata-item">
                  <Text variant="body2">👤</Text>
                  <Text variant="body2">{item.author.name}</Text>
                  {item.author.role && <Text variant="body2">• {item.author.role}</Text>}
                </Container>
              )}
              
              {config?.showViewCounts && item.viewCount && (
                <Container variant="default" className="metadata-item">
                  <Text variant="body2">👁️</Text>
                  <Text variant="body2">{item.viewCount.toLocaleString()} views</Text>
                </Container>
              )}
              
              {config?.showLastUpdated && item.lastUpdated && (
                <Container variant="default" className="metadata-item">
                  <Text variant="body2">📅</Text>
                  <Text variant="body2">Updated {new Date(item.lastUpdated).toLocaleDateString()}</Text>
                </Container>
              )}
            </Container>
            
            {/* Tags */}
            {config?.showTags && item.tags && item.tags.length > 0 && (
              <Container variant="default" className="faq-tags">
                {item.tags.map((tag, index) => (
                  <Text key={index} variant="body2" className="tag">
                    #{tag}
                  </Text>
                ))}
              </Container>
            )}
            
            {/* Helpful Voting */}
            {config?.showHelpfulVoting && (
              <Container variant="default" className="faq-voting">
                <Text variant="body2" className="voting-question">Was this helpful?</Text>
                <Container variant="default" className="voting-buttons">
                  <Button
                    variant={hasVoted && votedHelpful ? 'primary' : 'ghost'}
                    size="sm"
                    className={`voting-button helpful ${hasVoted && votedHelpful ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      this.handleHelpfulVote(item, true);
                    }}
                    disabled={hasVoted}
                    theme={theme}
                  >
                    <Text variant="body2">👍 Yes</Text>
                    {item.helpfulVotes && <Text variant="body2">({item.helpfulVotes})</Text>}
                  </Button>
                  <Button
                    variant={hasVoted && !votedHelpful ? 'primary' : 'ghost'}
                    size="sm"
                    className={`voting-button not-helpful ${hasVoted && !votedHelpful ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      this.handleHelpfulVote(item, false);
                    }}
                    disabled={hasVoted}
                    theme={theme}
                  >
                    <Text variant="body2">👎 No</Text>
                    {item.notHelpfulVotes && <Text variant="body2">({item.notHelpfulVotes})</Text>}
                  </Button>
                </Container>
              </Container>
            )}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render search component
   */
  private renderSearch = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { searchQuery, isSearchActive, searchResults } = this.state;
    
    if (!config?.showSearch) return null;
    
    const searchStyles = createFAQSearchStyles(theme, {
      mode: config?.searchMode,
      active: isSearchActive
    });
    
    return (
      <Container variant="default" className={searchStyles}>
        <Text variant="body2" className="search-icon">🔍</Text>
        
        <input
          type="text"
          className="search-input"
          placeholder={config?.searchPlaceholder || 'Search FAQ...'}
          value={searchQuery}
          onChange={(e) => this.handleSearchChange(e.target.value)}
        />
        
        {searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            className="search-clear"
            onClick={this.handleSearchClear}
            theme={theme}
          >
            <Text variant="body2">✕</Text>
          </Button>
        )}
        
        {isSearchActive && searchResults.length > 0 && (
          <Container variant="default" className="search-results">
            {searchResults.map(result => (
              <Container
                key={result.id}
                variant="default"
                className="search-result-item"
                onClick={() => this.handleItemClick(result)}
              >
                <Text variant="body1" className="result-title">{result.title}</Text>
                <Text variant="body2" className="result-category">
                  {result.category || 'General'}
                </Text>
              </Container>
            ))}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render category
   */
  private renderCategory = (category: FAQCategory): React.ReactNode => {
    const { theme, config } = this.props;
    const { expandedCategories, activeCategory } = this.state;
    
    const isExpanded = expandedCategories.has(category.id);
    const isActive = activeCategory === category.id;
    
    // Filter items for this category
    const categoryItems = this.filterItemsByCategory(
      this.props.items.filter(item => item.type === 'question'),
      category.id
    );
    
    const categoryStyles = createFAQCategoryStyles(theme, {
      expanded: isExpanded,
      showItemCount: true,
      showDescription: true,
      collapsible: config?.collapsibleCategories
    });
    
    return (
      <Container key={category.id} variant="default" className={categoryStyles}>
        {/* Category Header */}
        <Container 
          variant="default"
          className="category-header"
          onClick={() => this.handleCategoryClick(category)}
        >
          <Container variant="default" className="category-info">
            {category.icon && <Text variant="body2" className="category-icon">{category.icon}</Text>}
            <Container variant="default" className="category-details">
              <Text variant="h3" className="category-name">{category.name}</Text>
              {category.description && (
                <Text variant="body1" className="category-description">{category.description}</Text>
              )}
            </Container>
          </Container>
          <Container variant="default" className="category-meta">
            <Text variant="body2" className="item-count">{categoryItems.length}</Text>
            {config?.collapsibleCategories && (
              <Text variant="body2" className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
                ▼
              </Text>
            )}
          </Container>
        </Container>
        
        {/* Category Content */}
        <Container variant="default" className={`category-content ${!isExpanded ? 'collapsed' : ''}`}>
          {this.sortItems(categoryItems).map(item => this.renderFAQItem(item))}
        </Container>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    return (
      <LoadingState
        theme={theme}
        message="Loading FAQ items..."
        variant="subtle"
        size="md"
        className="faq-loading"
      />
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      items,
      categories,
      variant,
      size,
      config,
      className,
      testId
    } = this.props;

    const { isSearchActive, searchResults, isLoading } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Show loading state if loading
    if (isLoading) {
      return this.renderLoading();
    }

    // Get theme
    const faqTheme = this.getTheme();

    // Filter question items
    const questionItems = items.filter(item => item.type === 'question');

    // Generate styles
    const faqStyles = createFAQStyles(faqTheme, {
      variant,
      size,
      isSearchActive
    });

    // Combine class names
    const combinedClassName = [
      faqStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
      >
        {/* Search */}
        {this.renderSearch()}
        
        {/* Controls */}
        {(config?.showExpandAll || config?.showCollapseAll) && !isSearchActive && (
          <Container variant="default" style={{ 
            display: 'flex', 
            gap: theme.spacing.sm, 
            marginBottom: theme.spacing.md 
          }}>
            {config?.showExpandAll && (
              <Button
                theme={faqTheme}
                variant="secondary"
                size="sm"
                onClick={this.handleExpandAll}
              >
                <Text variant="body2">Expand All</Text>
              </Button>
            )}
            {config?.showCollapseAll && (
              <Button
                theme={faqTheme}
                variant="secondary"
                size="sm"
                onClick={this.handleCollapseAll}
              >
                <Text variant="body2">Collapse All</Text>
              </Button>
            )}
          </Container>
        )}
        
        {/* Content */}
        {isSearchActive ? (
          /* Search Results */
          <Container variant="default">
            <Text theme={faqTheme} variant="h3" style={{ marginBottom: theme.spacing.md }}>
              Search Results ({searchResults.length})
            </Text>
            {searchResults.map(item => this.renderFAQItem(item))}
          </Container>
        ) : (
          /* Categories or All Items */
          config?.showCategories && categories && categories.length > 0 ? (
            categories.map(category => this.renderCategory(category))
          ) : (
            this.sortItems(questionItems).map(item => this.renderFAQItem(item))
          )
        )}
      </Container>
    );
  }
}

export default FAQ;
