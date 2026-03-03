/**
 * Search Header Component
 * 
 * Enterprise-grade search-focused header with prominent search,
 * autocomplete, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createHeaderStyles,
  createResponsiveStyles,
  createHeaderAnimations
} from './styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';

/**
 * Search Suggestion
 */
export interface ISearchSuggestion {
  /** Suggestion ID */
  id: string;
  /** Suggestion text */
  text: string;
  /** Suggestion type */
  type?: 'recent' | 'popular' | 'category';
  /** Suggestion icon */
  icon?: React.ReactNode;
  /** Suggestion description */
  description?: string;
  /** On click handler */
  onClick?: (suggestion: ISearchSuggestion) => void;
}

/**
 * Search Header Props
 */
export interface ISearchHeaderProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Header title */
  title?: string;
  
  /** Logo */
  logo?: React.ReactNode;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Search value */
  searchValue?: string;
  
  /** Default search value */
  defaultSearchValue?: string;
  
  /** Search suggestions */
  suggestions?: ISearchSuggestion[];
  
  /** Show suggestions */
  showSuggestions?: boolean;
  
  /** Show recent searches */
  showRecentSearches?: boolean;
  
  /** Show search filters */
  showFilters?: boolean;
  
  /** Header size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Header variant */
  variant?: 'default' | 'minimal' | 'prominent';
  
  /** Search position */
  searchPosition?: 'left' | 'center' | 'right';
  
  /** Show logo */
  showLogo?: boolean;
  
  /** Show title */
  showTitle?: boolean;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** User menu */
  user?: {
    name: string;
    avatar?: string;
    email?: string;
  };
  
  /** Header actions */
  actions?: Array<{
    id: string;
    label: string;
    icon?: React.ReactNode;
    onClick?: () => void;
  }>;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On search change */
  onSearchChange?: (value: string) => void;
  
  /** On search submit */
  onSearchSubmit?: (value: string) => void;
  
  /** On suggestion click */
  onSuggestionClick?: (suggestion: ISearchSuggestion) => void;
  
  /** On clear search */
  onClearSearch?: () => void;
  
  /** On filter click */
  onFilterClick?: () => void;
  
  /** On user menu click */
  onUserMenuClick?: () => void;
}

/**
 * Search Header Component
 * 
 * A comprehensive search-focused header that provides prominent search,
 * autocomplete, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class SearchHeader extends React.PureComponent<ISearchHeaderProps, { 
  searchValue: string;
  showSuggestions: boolean;
  userMenuOpen: boolean;
  focused: boolean;
}> {
  static defaultProps: Partial<ISearchHeaderProps> = {
    searchPlaceholder: 'Search...',
    showSuggestions: true,
    showRecentSearches: true,
    showFilters: false,
    size: 'md',
    variant: 'default',
    searchPosition: 'center',
    showLogo: true,
    showTitle: false,
    sticky: false,
    testId: 'search-header'
  };

  /**
   * Component state
   */
  public state = {
    searchValue: this.props.defaultSearchValue || '',
    showSuggestions: false,
    userMenuOpen: false,
    focused: false
  };

  private searchInputRef = React.createRef<HTMLInputElement>();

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
  public componentDidUpdate(prevProps: ISearchHeaderProps): void {
    if (prevProps.searchValue !== this.props.searchValue && this.props.searchValue !== undefined) {
      this.setState({ searchValue: this.props.searchValue });
    }
  }

  /**
   * Handle search input change
   */
  private handleSearchChange = (value: string): void => {
    this.setState({ searchValue: value });
    
    if (this.props.onSearchChange) {
      this.props.onSearchChange(value);
    }
  };

  /**
   * Handle search submit
   */
  private handleSearchSubmit = (): void => {
    const { searchValue } = this.state;
    
    if (this.props.onSearchSubmit) {
      this.props.onSearchSubmit(searchValue);
    }
    
    this.setState({ showSuggestions: false });
  };

  /**
   * Handle search key press
   */
  private handleSearchKeyPress = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter') {
      this.handleSearchSubmit();
    } else if (event.key === 'Escape') {
      this.setState({ showSuggestions: false });
    }
  };

  /**
   * Handle search focus
   */
  private handleSearchFocus = (): void => {
    this.setState({ focused: true, showSuggestions: true });
  };

  /**
   * Handle search blur
   */
  private handleSearchBlur = (): void => {
    this.setState({ focused: false });
    
    // Delay hiding suggestions to allow click events
    setTimeout(() => {
      this.setState({ showSuggestions: false });
    }, 200);
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ISearchSuggestion): void => {
    this.setState({ searchValue: suggestion.text, showSuggestions: false });
    
    if (this.props.onSuggestionClick) {
      this.props.onSuggestionClick(suggestion);
    }
    
    if (this.props.onSearchSubmit) {
      this.props.onSearchSubmit(suggestion.text);
    }
  };

  /**
   * Handle clear search
   */
  private handleClearSearch = (): void => {
    this.setState({ searchValue: '', showSuggestions: false });
    
    if (this.props.onClearSearch) {
      this.props.onClearSearch();
    }
    
    if (this.props.onSearchChange) {
      this.props.onSearchChange('');
    }
  };

  /**
   * Handle user menu click
   */
  private handleUserMenuClick = (): void => {
    this.setState(prevState => ({ userMenuOpen: !prevState.userMenuOpen }));
    
    if (this.props.onUserMenuClick) {
      this.props.onUserMenuClick();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ISearchHeaderProps): boolean => {
    if (!props.theme) {
      console.warn('SearchHeader: theme prop is required');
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
   * Get header styles
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme, size, variant, sticky } = this.props;
    
    const baseStyles = createHeaderStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    return {
      ...baseStyles,
      position: sticky ? 'sticky' : 'relative',
      top: sticky ? 0 : 'auto',
      zIndex: sticky ? 100 : 'auto',
      backgroundColor: theme.colors.background.primary,
      borderBottom: variant === 'minimal' ? 'none' : `1px solid ${theme.colors.border.primary}`,
      boxShadow: sticky ? '0 2px 8px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  /**
   * Get search container styles
   */
  private getSearchContainerStyles = (): React.CSSProperties => {
    const { theme, searchPosition } = this.props;
    
    const positionStyles: Record<string, React.CSSProperties> = {
      left: { flex: 1, marginRight: theme.spacing.lg },
      center: { flex: 2, margin: '0 auto' },
      right: { flex: 1, marginLeft: theme.spacing.lg }
    };
    
    return {
      ...positionStyles[searchPosition || 'center'],
      maxWidth: searchPosition === 'center' ? '600px' : '100%'
    };
  };

  /**
   * Render logo section
   */
  private renderLogo = (): React.ReactNode => {
    const { theme, logo, showLogo } = this.props;
    
    if (!showLogo || !logo) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center'
      }}>
        {logo}
      </div>
    );
  };

  /**
   * Render title section
   */
  private renderTitle = (): React.ReactNode => {
    const { theme, title, showTitle } = this.props;
    
    if (!showTitle || !title) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center'
      }}>
        <Text
          theme={theme}
          variant="h4"
          weight="bold"
          color="primary"
        >
          {title}
        </Text>
      </div>
    );
  };

  /**
   * Render search input
   */
  private renderSearchInput = (): React.ReactNode => {
    const { theme, searchPlaceholder, showFilters } = this.props;
    const { searchValue, focused } = this.state;
    
    return (
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Search Icon */}
        <div style={{
          position: 'absolute',
          left: theme.spacing.md,
          color: theme.colors.text.tertiary,
          pointerEvents: 'none'
        }}>
          🔍
        </div>
        
        {/* Search Input */}
        <Input
          theme={theme}
          value={searchValue}
          placeholder={searchPlaceholder}
          onChange={this.handleSearchChange}
          onFocus={this.handleSearchFocus}
          onBlur={this.handleSearchBlur}
          onKeyPress={this.handleSearchKeyPress}
          style={{
            paddingLeft: `calc(${theme.typography.fontSize.lg} + ${theme.spacing.lg})`,
            paddingRight: showFilters ? `calc(${theme.typography.fontSize.lg} + ${theme.spacing.xl})` : theme.spacing.xl
          }}
        />
        
        {/* Clear Button */}
        {searchValue && (
          <Button
            theme={theme}
            variant="ghost"
            size="sm"
            onClick={this.handleClearSearch}
            style={{
              position: 'absolute',
              right: showFilters ? `calc(${theme.typography.fontSize.lg} + ${theme.spacing.lg})` : theme.spacing.sm,
              padding: theme.spacing.xs,
              minWidth: 'auto'
            }}
          >
            ×
          </Button>
        )}
        
        {/* Filter Button */}
        {showFilters && (
          <Button
            theme={theme}
            variant="ghost"
            size="sm"
            onClick={this.props.onFilterClick}
            style={{
              position: 'absolute',
              right: theme.spacing.sm,
              padding: theme.spacing.xs,
              minWidth: 'auto'
            }}
          >
            ⚙️
          </Button>
        )}
      </div>
    );
  };

  /**
   * Render search suggestions
   */
  private renderSearchSuggestions = (): React.ReactNode => {
    const { theme, suggestions, showRecentSearches } = this.props;
    const { showSuggestions, searchValue } = this.state;
    
    if (!showSuggestions || !searchValue) return null;
    
    const allSuggestions = suggestions || [];
    const filteredSuggestions = allSuggestions.filter(suggestion =>
      suggestion.text.toLowerCase().includes(searchValue.toLowerCase())
    );
    
    if (filteredSuggestions.length === 0) return null;
    
    return (
      <div style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        background: theme.colors.background.primary,
        border: `1px solid ${theme.colors.border.primary}`,
        borderRadius: theme.radius.md,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        maxHeight: '300px',
        overflowY: 'auto',
        zIndex: 1000
      }}>
        {filteredSuggestions.map((suggestion, index) => (
          <div
            key={suggestion.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing.sm,
              padding: theme.spacing.md,
              cursor: 'pointer',
              borderBottom: index < filteredSuggestions.length - 1 ? `1px solid ${theme.colors.border.primary}` : 'none',
              ':hover': {
                backgroundColor: theme.colors.background.secondary
              }
            }}
            onClick={() => this.handleSuggestionClick(suggestion)}
          >
            {suggestion.icon && (
              <span style={{ fontSize: theme.typography.fontSize.md }}>
                {suggestion.icon}
              </span>
            )}
            
            <div style={{ flex: 1 }}>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
              >
                {suggestion.text}
              </Text>
              {suggestion.description && (
                <Text
                  theme={theme}
                  variant="caption"
                  color="tertiary"
                >
                  {suggestion.description}
                </Text>
              )}
            </div>
            
            {suggestion.type && (
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
                style={{
                  background: theme.colors.background.secondary,
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  borderRadius: theme.radius.sm
                }}
              >
                {suggestion.type}
              </Text>
            )}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render user menu
   */
  private renderUserMenu = (): React.ReactNode => {
    const { theme, user } = this.props;
    const { userMenuOpen } = this.state;
    
    if (!user) return null;
    
    return (
      <div style={{ position: 'relative' }}>
        <Button
          theme={theme}
          variant="ghost"
          size="sm"
          onClick={this.handleUserMenuClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm
          }}
        >
          {user.avatar && (
            <img
              src={user.avatar}
              alt={user.name}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
          )}
          
          <div style={{ textAlign: 'left' }}>
            <Text
              theme={theme}
              variant="body2"
              weight="medium"
              color="primary"
            >
              {user.name}
            </Text>
            {user.email && (
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
              >
                {user.email}
              </Text>
            )}
          </div>
        </Button>
        
        {/* User Dropdown */}
        {userMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            background: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderRadius: theme.radius.md,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            minWidth: '200px',
            zIndex: 1000
          }}>
            <div style={{ padding: theme.spacing.sm }}>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Profile
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Settings
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Logout
              </Text>
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): React.ReactNode => {
    const { theme, actions } = this.props;
    
    if (!actions || actions.length === 0) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.sm
      }}>
        {actions.map(action => (
          <Button
            key={action.id}
            theme={theme}
            variant="ghost"
            size="sm"
            onClick={action.onClick}
          >
            {action.icon && <span style={{ marginRight: theme.spacing.xs }}>{action.icon}</span>}
            {action.label}
          </Button>
        ))}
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
    const headerTheme = this.getTheme();

    // Generate styles
    const headerStyles = this.getHeaderStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <header
        className={combinedClassName}
        data-testid={testId}
        style={headerStyles}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `${theme.spacing.md} ${theme.spacing.lg}`,
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          {/* Left Section: Logo, Title */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.lg
          }}>
            {this.renderLogo()}
            {this.renderTitle()}
          </div>
          
          {/* Center Section: Search */}
          <div style={this.getSearchContainerStyles()}>
            <div style={{ position: 'relative', width: '100%' }}>
              {this.renderSearchInput()}
              {this.renderSearchSuggestions()}
            </div>
          </div>
          
          {/* Right Section: Actions, User Menu */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.md
          }}>
            {this.renderActions()}
            {this.renderUserMenu()}
          </div>
        </div>
      </header>
    );
  }
}

export default SearchHeader;
