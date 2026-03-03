/**
 * Table of Contents Component
 * 
 * Enterprise-grade table of contents with document navigation,
 * scroll spy, and comprehensive search functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ITableOfContentsProps, 
  ITableOfContentsState,
  TOCItem,
  TOCItemLevel,
  TOCVariant,
  TOCSize,
  TOCPosition
} from './interfaces/TableOfContents.types';
import {
  createTableOfContentsStyles,
  createTOCItemStyles,
  createTOCSearchStyles,
  createTOCProgressStyles,
  createNavigationTreeStyles
} from './styles/TableOfContents.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Table of Contents Component
 * 
 * A comprehensive table of contents component that provides document
 * navigation, scroll spy, search functionality, and interactive features.
 * Follows atomic design principles as a molecule component.
 */
export class TableOfContents extends React.PureComponent<ITableOfContentsProps, ITableOfContentsState> {
  static defaultProps: Partial<ITableOfContentsProps> = {
    variant: 'default',
    size: 'md',
    position: 'left',
    config: {
      showProgress: true,
      showNumbers: true,
      showIcons: false,
      showBadges: false,
      showExpandCollapse: false,
      showSearch: true,
      showBackToTop: true,
      scrollOffset: 0,
      smoothScroll: true,
      autoUpdateActive: true,
      highlightActive: true,
      collapseInactive: false,
      maxDepth: 6,
      minDepth: 1,
      searchPlaceholder: 'Search table of contents...',
      searchDebounce: 300
    },
    testId: 'table-of-contents'
  };

  private searchTimeout: NodeJS.Timeout | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private scrollTimeout: NodeJS.Timeout | null = null;

  constructor(props: ITableOfContentsProps) {
    super(props);
    
    this.state = {
      searchQuery: '',
      searchResults: [],
      expandedItems: new Set(),
      activeId: props.activeId || '',
      scrollPosition: 0,
      isSearchActive: false,
      isBackToTopVisible: false
    };
  }

  /**
   * Component did mount - initialize observers and listeners
   */
  public componentDidMount(): void {
    this.initializeIntersectionObserver();
    this.initializeScrollListener();
    this.updateActiveItem();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: ITableOfContentsProps): void => {
    if (prevProps.activeId !== this.props.activeId) {
      this.setState({ activeId: this.props.activeId || '' });
    }
    
    if (prevProps.items !== this.props.items) {
      this.updateActiveItem();
    }
  }

  /**
   * Component will unmount - cleanup observers and listeners
   */
  public componentWillUnmount(): void {
    this.cleanupIntersectionObserver();
    this.cleanupScrollListener();
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }
  }

  /**
   * Initialize intersection observer for scroll spy
   */
  private initializeIntersectionObserver = (): void => {
    if (!this.props.config?.autoUpdateActive || typeof window === 'undefined') return;
    
    const options: IntersectionObserverInit = {
      root: this.props.config.root ? document.querySelector(this.props.config.root) : null,
      rootMargin: this.props.config.rootMargin || '0px',
      threshold: this.props.config.threshold || 0.5
    };
    
    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) {
            this.setState({ activeId: id });
          }
        }
      });
    }, options);
    
    // Observe all heading elements
    this.observeHeadingElements();
  };

  /**
   * Initialize scroll listener
   */
  private initializeScrollListener = (): void => {
    if (typeof window === 'undefined') return;
    
    window.addEventListener('scroll', this.handleScroll);
  };

  /**
   * Cleanup intersection observer
   */
  private cleanupIntersectionObserver = (): void => {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }
  };

  /**
   * Cleanup scroll listener
   */
  private cleanupScrollListener = (): void => {
    if (typeof window === 'undefined') return;
    
    window.removeEventListener('scroll', this.handleScroll);
  };

  /**
   * Observe heading elements
   */
  private observeHeadingElements = (): void => {
    if (!this.intersectionObserver) return;
    
    // Find all heading elements that match TOC items
    this.props.items.forEach(item => {
      const element = document.getElementById(item.anchor || item.id);
      if (element) {
        this.intersectionObserver.observe(element);
      }
    });
  };

  /**
   * Handle scroll events
   */
  private handleScroll = (): void => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const isBackToTopVisible = scrollPosition > 300;
    
    this.setState({
      scrollPosition,
      isBackToTopVisible
    });
  };

  /**
   * Update active item based on scroll position
   */
  private updateActiveItem = (): void => {
    if (!this.props.config?.autoUpdateActive) return;
    
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    let activeItem: TOCItem | null = null;
    
    // Find the item whose element is currently in view
    this.props.items.forEach(item => {
      const element = document.getElementById(item.anchor || item.id);
      if (element) {
        const rect = element.getBoundingClientRect();
        const elementTop = rect.top + scrollPosition;
        
        if (elementTop <= scrollPosition + 100) {
          activeItem = item;
        }
      }
    });
    
    if (activeItem) {
      this.setState({ activeId: activeItem.id });
    }
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (query: string): void => {
    this.setState({ searchQuery: query });
    
    // Debounce search
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    
    this.searchTimeout = setTimeout(() => {
      this.performSearch(query);
    }, this.props.config?.searchDebounce || 300);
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
  private searchItems = (query: string): TOCItem[] => {
    const results: TOCItem[] = [];
    const lowerQuery = query.toLowerCase();
    
    const searchRecursive = (items: TOCItem[]): void => {
      items.forEach(item => {
        if (item.title.toLowerCase().includes(lowerQuery)) {
          results.push(item);
        }
        
        if (item.children) {
          searchRecursive(item.children);
        }
      });
    };
    
    searchRecursive(this.props.items);
    return results;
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
  private handleItemClick = (item: TOCItem): void => {
    const { onItemClick, config } = this.props;
    
    // Scroll to element
    this.scrollToElement(item.anchor || item.id, config?.scrollOffset || 0);
    
    // Update active item
    this.setState({ activeId: item.id });
    
    // Call callback
    if (onItemClick) {
      onItemClick(item);
    }
    
    // Clear search if active
    if (this.state.isSearchActive) {
      this.handleSearchClear();
    }
  };

  /**
   * Handle item expand
   */
  private handleItemExpand = (item: TOCItem): void => {
    const { onItemExpand } = this.props;
    
    this.setState(prevState => ({
      expandedItems: new Set([...prevState.expandedItems, item.id])
    }));
    
    if (onItemExpand) {
      onItemExpand(item);
    }
  };

  /**
   * Handle item collapse
   */
  private handleItemCollapse = (item: TOCItem): void => {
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
   * Handle back to top
   */
  private handleBackToTop = (): void => {
    const { onBackToTop, config } = this.props;
    
    if (config?.smoothScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
    
    this.setState({ isBackToTopVisible: false });
    
    if (onBackToTop) {
      onBackToTop();
    }
  };

  /**
   * Scroll to element
   */
  private scrollToElement = (elementId: string, offset: number): void => {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
    const targetPosition = elementTop - offset;
    
    if (this.props.config?.smoothScroll) {
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    } else {
      window.scrollTo(0, targetPosition);
    }
  };

  /**
   * Filter items by configuration
   */
  private filterItems = (items: TOCItem[]): TOCItem[] => {
    const { config } = this.props;
    
    if (!config) return items;
    
    return items.filter(item => {
      // Filter by depth
      if (config.minDepth && item.level < config.minDepth) return false;
      if (config.maxDepth && item.level > config.maxDepth) return false;
      
      // Filter by level
      if (config.filterByLevel && !config.filterByLevel.includes(item.level)) return false;
      
      return true;
    });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITableOfContentsProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('TableOfContents: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('TableOfContents component requires a theme prop');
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
   * Render TOC item
   */
  private renderTOCItem = (item: TOCItem): React.ReactNode => {
    const { theme, config, variant, size } = this.props;
    const { activeId, expandedItems } = this.state;
    
    const isActive = activeId === item.id;
    const isExpanded = expandedItems.has(item.id);
    const hasChildren = item.children && item.children.length > 0;
    
    const itemStyles = createTOCItemStyles(theme, {
      level: item.level,
      active: isActive,
      expanded: isExpanded,
      showProgress: config?.showProgress,
      showNumbers: config?.showNumbers,
      showIcons: config?.showIcons,
      showBadges: config?.showBadges,
      showExpandCollapse: config?.showExpandCollapse && hasChildren
    });
    
    return (
      <div key={item.id} className="tree-item" data-level={item.level}>
        <button
          className={itemStyles}
          onClick={() => this.handleItemClick(item)}
          data-level={item.level}
        >
          <div className="toc-item-content">
            {config?.showNumbers && (
              <span className="toc-item-number">{item.level}.</span>
            )}
            
            {config?.showIcons && item.icon && (
              <span className="toc-item-icon">{item.icon}</span>
            )}
            
            <span className="toc-item-title">{item.title}</span>
            
            {config?.showBadges && item.badge && (
              <span className="toc-item-badge">{item.badge}</span>
            )}
          </div>
          
          {config?.showExpandCollapse && hasChildren && (
            <button
              className={`toc-item-expand ${isExpanded ? 'expanded' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                if (isExpanded) {
                  this.handleItemCollapse(item);
                } else {
                  this.handleItemExpand(item);
                }
              }}
            >
              ▶
            </button>
          )}
          
          {config?.showProgress && item.progress !== undefined && (
            <div className="toc-item-progress">
              <div 
                className="progress-fill" 
                style={{ width: `${item.progress}%` }}
              />
            </div>
          )}
        </button>
        
        {hasChildren && isExpanded && (
          <div className="tree-children">
            {item.children!.map(child => this.renderTOCItem(child))}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render search component
   */
  private renderSearch = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { searchQuery, isSearchActive, searchResults } = this.state;
    
    if (!config?.showSearch) return null;
    
    const searchStyles = createTOCSearchStyles(theme, { active: isSearchActive });
    
    return (
      <div className={searchStyles}>
        <span className="search-icon">🔍</span>
        
        <input
          type="text"
          className="search-input"
          placeholder={config?.searchPlaceholder || 'Search...'}
          value={searchQuery}
          onChange={(e) => this.handleSearchChange(e.target.value)}
        />
        
        {searchQuery && (
          <button
            className="search-clear"
            onClick={this.handleSearchClear}
          >
            ✕
          </button>
        )}
        
        {isSearchActive && searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map(result => (
              <div
                key={result.id}
                className="search-result-item"
                onClick={() => this.handleItemClick(result)}
              >
                <div className="result-title">{result.title}</div>
                <div className="result-level">Level {result.level}</div>
              </div>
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
      items,
      variant,
      size,
      position,
      config,
      className,
      testId
    } = this.props;

    const { isBackToTopVisible, isSearchActive } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const tocTheme = this.getTheme();

    // Filter items based on configuration
    const filteredItems = this.filterItems(items);

    // Generate styles
    const tocStyles = createTableOfContentsStyles(tocTheme, {
      variant,
      size,
      position,
      isSearchActive
    });

    // Combine class names
    const combinedClassName = [
      tocStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <>
        <nav
          className={combinedClassName}
          data-testid={testId}
          role="navigation"
          aria-label="Table of contents"
        >
          {/* Search */}
          {this.renderSearch()}
          
          {/* TOC Items */}
          {isSearchActive && this.state.searchResults.length > 0 ? (
            <div>
              {this.state.searchResults.map(item => this.renderTOCItem(item))}
            </div>
          ) : (
            <div>
              {filteredItems.map(item => this.renderTOCItem(item))}
            </div>
          )}
        </nav>
        
        {/* Back to top button */}
        {config?.showBackToTop && isBackToTopVisible && (
          <button
            onClick={this.handleBackToTop}
            style={{
              position: 'fixed',
              bottom: tocTheme.spacing.lg,
              right: tocTheme.spacing.lg,
              background: tocTheme.colors.brand?.['500'] || '#3b82f6',
              color: tocTheme.colors.text.inverse || '#ffffff',
              border: 'none',
              borderRadius: tocTheme.radius.full,
              padding: `${tocTheme.spacing.sm} ${tocTheme.spacing.md}`,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              transition: 'all 0.2s ease',
              zIndex: 1000
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            ↑ Back to Top
          </button>
        )}
      </>
    );
  }
}

export default TableOfContents;
