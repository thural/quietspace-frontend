/**
 * Enhanced Navbar Component
 * 
 * Enterprise-grade navbar with multi-section navigation,
 * search integration, tooltips, and responsive design.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IEnhancedNavbarProps, 
  IEnhancedNavbarState,
  NavbarSection,
  NavbarSearchSuggestion,
  HeaderNavigationItem,
  NavbarNotification
} from './interfaces/EnhancedNavbar.types';
import {
  createEnhancedNavbarStyles,
  createNavbarContainerStyles,
  createNavbarSectionStyles,
  createNavbarSearchStyles,
  createMobileMenuStyles
} from './styles/EnhancedNavbar.styles';

// Import atoms for composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';
import LoadingState from '../../molecules/LoadingState/LoadingState';

/**
 * Enhanced Navbar Component
 * 
 * A comprehensive navigation bar that provides multi-section layout,
 * integrated search functionality, tooltips, and fully responsive design.
 * Follows atomic design principles as an organism component.
 */
export class EnhancedNavbar extends React.PureComponent<IEnhancedNavbarProps, IEnhancedNavbarState> {
  static defaultProps: Partial<IEnhancedNavbarProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    sticky: false,
    transparent: false,
    height: 64,
    sections: {
      brand: true,
      navigation: true,
      search: false,
      actions: true,
      user: true,
      notifications: true
    },
    container: {
      maxWidth: 'xl',
      centered: true,
      padding: true
    },
    responsive: {
      mobile: {
        layout: 'collapsible',
        hideSections: ['search'],
        showHamburger: true
      }
    },
    animations: {
      enabled: true,
      duration: 300,
      easing: 'ease',
      stagger: 50
    },
    testId: 'enhanced-navbar'
  };

  private navbarRef = React.createRef<HTMLDivElement>();
  private searchTimeout: NodeJS.Timeout | null = null;
  private resizeObserver: ResizeObserver | null = null;

  constructor(props: IEnhancedNavbarProps) {
    super(props);
    
    this.state = {
      searchQuery: '',
      searchSuggestions: [],
      searchActive: false,
      searchLoading: false,
      mobileMenuOpen: false,
      userMenuOpen: false,
      notificationPanelOpen: false,
      activeNavigationItem: null,
      activeSection: null,
      scrollPosition: 0,
      isScrolled: false,
      viewportWidth: 0,
      currentBreakpoint: 'desktop'
    };
  }

  /**
   * Component did mount - initialize listeners
   */
  public componentDidMount(): void {
    this.initializeEventListeners();
    this.updateViewportWidth();
    this.updateScrollPosition();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IEnhancedNavbarProps): void {
    // Handle scroll-based transparency changes
    if (prevProps.transparent !== this.props.transparent) {
      this.updateScrollPosition();
    }
  }

  /**
   * Component will unmount - cleanup listeners
   */
  public componentWillUnmount(): void {
    this.cleanupEventListeners();
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }

  /**
   * Initialize event listeners
   */
  private initializeEventListeners = (): void => {
    // Scroll listener for transparency effects
    if (this.props.transparent) {
      window.addEventListener('scroll', this.handleScroll);
    }

    // Resize observer for responsive behavior
    if (typeof window !== 'undefined' && window.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(this.handleResize);
      if (this.navbarRef.current) {
        this.resizeObserver.observe(this.navbarRef.current);
      }
    }

    // Escape key handler
    document.addEventListener('keydown', this.handleDocumentKeydown);
  };

  /**
   * Cleanup event listeners
   */
  private cleanupEventListeners = (): void => {
    if (this.props.transparent) {
      window.removeEventListener('scroll', this.handleScroll);
    }
    
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  };

  /**
   * Handle scroll events
   */
  private handleScroll = (): void => {
    this.updateScrollPosition();
  };

  /**
   * Handle resize events
   */
  private handleResize = (): void => {
    this.updateViewportWidth();
  };

  /**
   * Handle document keydown events
   */
  private handleDocumentKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      this.closeAllMenus();
    }
  };

  /**
   * Update scroll position and scrolled state
   */
  private updateScrollPosition = (): void => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const isScrolled = scrollPosition > 10;
    
    this.setState({
      scrollPosition,
      isScrolled
    });
  };

  /**
   * Update viewport width and breakpoint
   */
  private updateViewportWidth = (): void => {
    const width = window.innerWidth;
    let breakpoint: 'mobile' | 'tablet' | 'desktop' = 'desktop';
    
    if (width <= 768) {
      breakpoint = 'mobile';
    } else if (width <= 1024) {
      breakpoint = 'tablet';
    }
    
    this.setState({
      viewportWidth: width,
      currentBreakpoint: breakpoint
    });
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (value: string): void => {
    this.setState({ searchQuery: value });
    
    // Debounce search
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    
    const { search } = this.props;
    if (search?.debounceTime && search.debounceTime > 0) {
      this.searchTimeout = setTimeout(() => {
        this.performSearch(value);
      }, search.debounceTime);
    } else {
      this.performSearch(value);
    }
  };

  /**
   * Perform search operation
   */
  private performSearch = async (query: string): Promise<void> => {
    const { search, onSearch } = this.props;
    const { minQueryLength = 2 } = search || {};
    
    if (query.length < minQueryLength) {
      this.setState({ searchSuggestions: [] });
      return;
    }
    
    this.setState({ searchLoading: true });
    
    try {
      // Use provided suggestions or call search handler
      let suggestions: NavbarSearchSuggestion[] = [];
      
      if (search?.suggestions) {
        // Filter suggestions based on query
        suggestions = search.suggestions.filter(suggestion =>
          suggestion.text.toLowerCase().includes(query.toLowerCase())
        );
      } else if (onSearch) {
        // Call external search handler
        await onSearch(query, suggestions);
      }
      
      this.setState({ 
        searchSuggestions: suggestions,
        searchLoading: false 
      });
    } catch (error) {
      console.error('Search failed:', error);
      this.setState({ 
        searchSuggestions: [],
        searchLoading: false 
      });
    }
  };

  /**
   * Handle search focus
   */
  private handleSearchFocus = (): void => {
    this.setState({ searchActive: true });
  };

  /**
   * Handle search blur
   */
  private handleSearchBlur = (): void => {
    // Delay blur to allow suggestion clicks
    setTimeout(() => {
      this.setState({ searchActive: false });
    }, 200);
  };

  /**
   * Handle search submission
   */
  private handleSearchSubmit = (query: string, suggestion?: NavbarSearchSuggestion): void => {
    const { onSearch, search } = this.props;
    
    if (suggestion?.onClick) {
      suggestion.onClick(suggestion);
    } else if (onSearch) {
      onSearch(query, suggestion ? [suggestion] : undefined);
    }
    
    // Clear search if configured
    if (search?.clearOnSelection) {
      this.setState({ 
        searchQuery: '',
        searchSuggestions: [],
        searchActive: false 
      });
    }
  };

  /**
   * Handle navigation item click
   */
  private handleNavigationClick = (item: HeaderNavigationItem, section: NavbarSection): void => {
    const { onNavigationClick } = this.props;
    
    this.setState({ 
      activeNavigationItem: item,
      activeSection: section 
    });
    
    if (item.onClick) {
      item.onClick();
    } else if (onNavigationClick) {
      onNavigationClick(item, section);
    }
    
    // Close mobile menu if open
    if (this.state.mobileMenuOpen) {
      this.handleMobileMenuToggle(false);
    }
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: any): void => {
    const { onActionClick } = this.props;
    
    if (action.onClick) {
      action.onClick();
    } else if (onActionClick) {
      onActionClick(action);
    }
  };

  /**
   * Handle user menu toggle
   */
  private handleUserMenuToggle = (open: boolean): void => {
    this.setState({ 
      userMenuOpen: open,
      notificationPanelOpen: false // Close other menus
    });
  };

  /**
   * Handle notification panel toggle
   */
  private handleNotificationPanelToggle = (open: boolean): void => {
    this.setState({ 
      notificationPanelOpen: open,
      userMenuOpen: false // Close other menus
    });
  };

  /**
   * Handle mobile menu toggle
   */
  private handleMobileMenuToggle = (open: boolean): void => {
    const { onMobileMenuToggle } = this.props;
    
    this.setState({ mobileMenuOpen: open });
    
    if (onMobileMenuToggle) {
      onMobileMenuToggle(open);
    }
  };

  /**
   * Close all menus
   */
  private closeAllMenus = (): void => {
    this.setState({
      mobileMenuOpen: false,
      userMenuOpen: false,
      notificationPanelOpen: false,
      searchActive: false
    });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IEnhancedNavbarProps): boolean => {
    if (!props.sections || Object.keys(props.sections).length === 0) {
      console.warn('EnhancedNavbar: No sections provided');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('EnhancedNavbar component requires a theme prop');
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
   * Render brand section
   */
  private renderBrandSection = (): React.ReactNode => {
    const { theme, brand } = this.props;
    const sectionStyles = createNavbarSectionStyles(theme, 'brand');
    
    if (!this.props.sections.brand) return null;
    
    return (
      <Container variant="default" className={sectionStyles}>
        {brand?.url ? (
          <Container variant="default" as="a" href={brand.url} onClick={brand.onClick}>
            {brand?.logo ? (
              <Image
                theme={theme}
                src={brand.logo}
                alt={brand.title || 'Brand Logo'}
                fit="contain"
                className="navbar-brand-logo"
              />
            ) : (
              <Text variant="h4">{brand?.title || 'Brand'}</Text>
            )}
          </Container>
        ) : (
          <Container variant="default" onClick={brand?.onClick}>
            {brand?.logo ? (
              <Image
                theme={theme}
                src={brand.logo}
                alt={brand.title || 'Brand Logo'}
                fit="contain"
                className="navbar-brand-logo"
              />
            ) : (
              <Text variant="h4">{brand?.title || 'Brand'}</Text>
            )}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render navigation section
   */
  private renderNavigationSection = (): React.ReactNode => {
    const { theme, sections } = this.props;
    const { activeNavigationItem } = this.state;
    
    const navSection = sections.navigation;
    if (!navSection || typeof navSection === 'boolean') return null;
    
    const sectionStyles = createNavbarSectionStyles(theme, 'navigation', navSection);
    
    return (
      <Container variant="default" className={sectionStyles}>
        {navSection.items.map(item => (
          <Button
            key={item.id}
            variant="ghost"
            size="sm"
            theme={theme}
            className={`nav-item ${activeNavigationItem?.id === item.id ? 'active' : ''}`}
            onClick={() => this.handleNavigationClick(item, 'navigation')}
            disabled={item.disabled}
          >
            <Text variant="body2">{item.icon}</Text>
            <Text variant="body2">{item.label}</Text>
            {item.badge && (
              <StatusIndicator
                theme={theme}
                status="info"
                text={item.badge.toString()}
                position="inline"
                size="xs"
                variant="solid"
              />
            )}
          </Button>
        ))}
      </Container>
    );
  };

  /**
   * Render search section
   */
  private renderSearchSection = (): React.ReactNode => {
    const { theme, search } = this.props;
    const { searchQuery, searchActive, searchLoading, searchSuggestions } = this.state;
    
    if (!this.props.sections.search || !search) return null;
    
    const sectionStyles = createNavbarSectionStyles(theme, 'search');
    const searchStyles = createNavbarSearchStyles(theme, {
      width: search.width,
      active: searchActive,
      loading: searchLoading
    });
    
    return (
      <Container variant="default" className={`${sectionStyles} ${search.width === 'full' ? 'full-width' : ''}`}>
        <Container variant="default" className={searchStyles}>
          <Text variant="body2" className="search-icon">🔍</Text>
          <input
            type="text"
            className="search-input"
            placeholder={search.placeholder || 'Search...'}
            value={searchQuery}
            onChange={(e) => this.handleSearchChange(e.target.value)}
            onFocus={this.handleSearchFocus}
            onBlur={this.handleSearchBlur}
          />
          {searchLoading && (
            <LoadingState
              theme={theme}
              message=""
              variant="subtle"
              size="sm"
              className="navbar-search-loading"
              showSpinner={true}
            />
          )}
          
          {searchActive && searchSuggestions.length > 0 && (
            <Container variant="default" className="search-suggestions">
              {searchSuggestions.map(suggestion => (
                <Container
                  key={suggestion.id}
                  variant="default"
                  className="suggestion-item"
                  onClick={() => this.handleSearchSubmit(searchQuery, suggestion)}
                >
                  {suggestion.icon && (
                    <Text variant="body2" className="suggestion-icon">{suggestion.icon}</Text>
                  )}
                  <Container variant="default" className="suggestion-content">
                    <Text variant="body2" className="suggestion-text">{suggestion.text}</Text>
                    {suggestion.description && (
                      <Text variant="caption" className="suggestion-description">{suggestion.description}</Text>
                    )}
                  </Container>
                </Container>
              ))}
            </Container>
          )}
        </Container>
      </Container>
    );
  };

  /**
   * Render actions section
   */
  private renderActionsSection = (): React.ReactNode => {
    const { theme, actions } = this.props;
    
    if (!this.props.sections.actions || !actions) return null;
    
    const sectionStyles = createNavbarSectionStyles(theme, 'actions');
    
    return (
      <Container variant="default" className={sectionStyles}>
        {actions.map(action => (
          <Button
            key={action.id}
            theme={theme}
            variant={action.variant || 'ghost'}
            size="sm"
            onClick={() => this.handleActionClick(action)}
            disabled={action.disabled}
            loading={action.loading}
          >
            <Text variant="body2">{action.icon}</Text>
            <Text variant="body2">{action.label}</Text>
            {action.badge && (
              <StatusIndicator
                theme={theme}
                status="info"
                text={action.badge.toString()}
                position="inline"
                size="xs"
                variant="solid"
              />
            )}
          </Button>
        ))}
      </Container>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      variant,
      size,
      layout,
      sticky,
      transparent,
      height,
      sections,
      container,
      responsive,
      className = '',
      testId = 'enhanced-navbar'
    } = this.props;

    const { isScrolled, mobileMenuOpen } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const navbarTheme = this.getTheme();

    // Generate styles
    const navbarStyles = createEnhancedNavbarStyles(navbarTheme, {
      variant,
      size,
      height,
      sticky,
      transparent,
      isScrolled
    });
    
    const containerStyles = createNavbarContainerStyles(navbarTheme, container);
    const mobileMenuStyles = createMobileMenuStyles(navbarTheme, {
      open: mobileMenuOpen,
      layout: responsive?.mobile?.layout
    });

    // Combine class names
    const combinedClassName = [
      navbarStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <>
        <Container
          variant="default"
          as="nav"
          ref={this.navbarRef}
          className={combinedClassName}
          testId={testId}
          data-scrolled={isScrolled}
          data-mobile-menu-open={mobileMenuOpen}
        >
          <Container variant="default" className={containerStyles}>
            {/* Mobile menu button */}
            {responsive?.mobile?.showHamburger && (
              <Button
                variant="ghost"
                size="sm"
                theme={theme}
                className="mobile-menu-button"
                onClick={() => this.handleMobileMenuToggle(!mobileMenuOpen)}
              >
                <Text variant="body2">{mobileMenuOpen ? '✕' : '☰'}</Text>
              </Button>
            )}
            
            {/* Brand section */}
            {this.renderBrandSection()}
            
            {/* Navigation section */}
            {this.renderNavigationSection()}
            
            {/* Search section */}
            {this.renderSearchSection()}
            
            {/* Spacer for split layout */}
            {layout === 'split' && <div style={{ flex: 1 }} />}
            
            {/* Actions section */}
            {this.renderActionsSection()}
          </Container>
        </Container>
        
        {/* Mobile menu overlay and panel */}
        <Container variant="default" className={mobileMenuStyles}>
          <Container 
            variant="default"
            className="mobile-menu-overlay"
            onClick={() => this.handleMobileMenuToggle(false)}
          />
          <Container variant="default" className="mobile-menu-panel">
            {/* Mobile menu content */}
            <Container variant="default" style={{ padding: navbarTheme.spacing.lg }}>
              {this.renderNavigationSection()}
              {this.renderActionsSection()}
            </Container>
          </Container>
        </Container>
      </>
    );
  }
}

export default EnhancedNavbar;
