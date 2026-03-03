/**
 * Error Page Component
 * 
 * Enterprise-grade error page layouts with 404, 500,
 * and maintenance page templates with search and suggestions.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IErrorPageProps, 
  IErrorPageState,
  ErrorPageType,
  ErrorPageSuggestion,
  ErrorPageAction
} from './interfaces/ErrorPages.types';
import { ERROR_PAGE_CONFIGS } from './interfaces/ErrorPages.types';
import {
  createErrorPageStyles,
  createErrorSectionStyles,
  createErrorIllustrationStyles,
  createErrorContentStyles,
  createErrorSearchStyles,
  createErrorSuggestionsStyles,
  createErrorActionsStyles,
  createErrorContactStyles
} from './styles/ErrorPages.styles';

// Import atoms for composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Error Page Component
 * 
 * A comprehensive error page component that provides different
 * error layouts (404, 500, maintenance) with search functionality,
 * suggested links, and customizable actions.
 * Follows atomic design principles as a template component.
 */
export class ErrorPage extends React.PureComponent<IErrorPageProps, IErrorPageState> {
  static defaultProps: Partial<IErrorPageProps> = {
    config: ERROR_PAGE_CONFIGS['404'],
    testId: 'error-page'
  };

  private searchTimeout: NodeJS.Timeout | null = null;

  constructor(props: IErrorPageProps) {
    super(props);
    
    this.state = {
      searchQuery: '',
      searchActive: false,
      searchResults: [],
      searchLoading: false
    };
  }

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
    }, 300);
  };

  /**
   * Perform search operation
   */
  private performSearch = async (query: string): Promise<void> => {
    const { onSearch, config } = this.props;
    const { suggestions } = config;
    
    if (!query.trim()) {
      this.setState({ searchResults: [] });
      return;
    }
    
    this.setState({ searchLoading: true });
    
    try {
      let results: ErrorPageSuggestion[] = [];
      
      if (suggestions) {
        // Filter suggestions based on query
        results = suggestions.filter(suggestion =>
          suggestion.title.toLowerCase().includes(query.toLowerCase()) ||
          suggestion.description?.toLowerCase().includes(query.toLowerCase())
        );
      }
      
      if (onSearch) {
        await onSearch(query);
      }
      
      this.setState({ 
        searchResults: results,
        searchLoading: false 
      });
    } catch (error) {
      console.error('Search failed:', error);
      this.setState({ 
        searchResults: [],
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
    // Delay blur to allow result clicks
    setTimeout(() => {
      this.setState({ searchActive: false });
    }, 200);
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: ErrorPageAction): void => {
    const { onActionClick } = this.props;
    
    if (action.onClick) {
      action.onClick();
    } else if (action.url) {
      if (action.external) {
        window.open(action.url, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = action.url;
      }
    } else if (onActionClick) {
      onActionClick(action);
    }
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ErrorPageSuggestion): void => {
    const { onSuggestionClick } = this.props;
    
    if (suggestion.external) {
      window.open(suggestion.url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = suggestion.url;
    }
    
    if (onSuggestionClick) {
      onSuggestionClick(suggestion);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IErrorPageProps): boolean => {
    if (!props.config) {
      console.warn('ErrorPage: No configuration provided');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('ErrorPage component requires a theme prop');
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
   * Render error illustration
   */
  private renderIllustration = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { type, illustration, variant = 'default' } = config;
    
    const illustrationStyles = createErrorIllustrationStyles(theme, {
      errorType: type,
      size: variant === 'illustrated' ? 'lg' : 'md',
      variant: variant === 'illustrated' ? 'animated' : 'default'
    });
    
    if (illustration) {
      return <div className={illustrationStyles}>{illustration}</div>;
    }
    
    return <div className={illustrationStyles} />;
  };

  /**
   * Render error content
   */
  private renderContent = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { title, subtitle, description, code } = config;
    
    const contentStyles = createErrorContentStyles(theme);
    
    return (
      <div className={contentStyles}>
        {code && (
          <div className="error-code">{code}</div>
        )}
        
        {title && (
          <h1 className="error-title">{title}</h1>
        )}
        
        {subtitle && (
          <p className="error-subtitle">{subtitle}</p>
        )}
        
        {description && (
          <p className="error-description">{description}</p>
        )}
      </div>
    );
  };

  /**
   * Render search section
   */
  private renderSearch = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { showSearch, searchPlaceholder } = config;
    const { searchQuery, searchActive, searchLoading, searchResults } = this.state;
    
    if (!showSearch) return null;
    
    const searchStyles = createErrorSearchStyles(theme);
    
    return (
      <div className={searchStyles}>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            className="search-input"
            placeholder={searchPlaceholder || 'Search for help...'}
            value={searchQuery}
            onChange={(e) => this.handleSearchChange(e.target.value)}
            onFocus={this.handleSearchFocus}
            onBlur={this.handleSearchBlur}
          />
          <button className="search-button">
            🔍
          </button>
          
          {searchActive && searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map(result => (
                <div
                  key={result.id}
                  className="suggestion-item"
                  onClick={() => this.handleSuggestionClick(result)}
                >
                  {result.icon && <span className="suggestion-icon">{result.icon}</span>}
                  <div className="suggestion-content">
                    <div className="suggestion-title">{result.title}</div>
                    {result.description && (
                      <div className="suggestion-description">{result.description}</div>
                    )}
                  </div>
                  {result.external && <span className="suggestion-external">↗</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render suggestions section
   */
  private renderSuggestions = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { showSuggestions, suggestions } = config;
    
    if (!showSuggestions || !suggestions || suggestions.length === 0) return null;
    
    const suggestionsStyles = createErrorSuggestionsStyles(theme, {
      layout: 'grid',
      maxSuggestions: 6
    });
    
    return (
      <div className={suggestionsStyles}>
        <h2 className="suggestions-title">Helpful Links</h2>
        <div className="suggestions-grid">
          {suggestions.map(suggestion => (
            <div
              key={suggestion.id}
              className="suggestion-item"
              onClick={() => this.handleSuggestionClick(suggestion)}
            >
              {suggestion.icon && <span className="suggestion-icon">{suggestion.icon}</span>}
              <div className="suggestion-content">
                <div className="suggestion-title">{suggestion.title}</div>
                {suggestion.description && (
                  <div className="suggestion-description">{suggestion.description}</div>
                )}
              </div>
              {suggestion.external && <span className="suggestion-external">↗</span>}
            </div>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render actions section
   */
  private renderActions = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { actions } = config;
    
    if (!actions || actions.length === 0) return null;
    
    const actionsStyles = createErrorActionsStyles(theme, {
      layout: 'horizontal'
    });
    
    return (
      <div className={actionsStyles}>
        {actions.map(action => (
          <button
            key={action.id}
            className={`action-button ${action.type || 'secondary'}`}
            onClick={() => this.handleActionClick(action)}
            disabled={action.disabled}
          >
            {action.loading && <span className="loading-spinner">⟳</span>}
            {action.icon && <span>{action.icon}</span>}
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render contact section
   */
  private renderContact = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { contact } = config;
    
    if (!contact) return null;
    
    const contactStyles = createErrorContactStyles(theme);
    
    return (
      <div className={contactStyles}>
        <h2 className="contact-title">Need Help?</h2>
        {contact.helpText && (
          <p className="contact-text">{contact.helpText}</p>
        )}
        <div className="contact-links">
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="contact-link">
              📧 {contact.email}
            </a>
          )}
          {contact.phone && (
            <a href={`tel:${contact.phone}`} className="contact-link">
              📞 {contact.phone}
            </a>
          )}
          {contact.supportUrl && (
            <a href={contact.supportUrl} className="contact-link">
              💬 Support Center
            </a>
          )}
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
      config,
      className = '',
      testId = 'error-page'
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const errorTheme = this.getTheme();

    // Generate styles
    const pageStyles = createErrorPageStyles(errorTheme, {
      variant: config.variant,
      background: config.background
    });
    
    const sectionStyles = createErrorSectionStyles(errorTheme);

    // Combine class names
    const combinedClassName = [
      pageStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        data-error-type={config.type}
        data-error-variant={config.variant}
      >
        <div className={sectionStyles}>
          {/* Error Illustration */}
          {this.renderIllustration()}
          
          {/* Error Content */}
          {this.renderContent()}
          
          {/* Search Section */}
          {this.renderSearch()}
          
          {/* Suggestions Section */}
          {this.renderSuggestions()}
          
          {/* Actions Section */}
          {this.renderActions()}
          
          {/* Contact Section */}
          {this.renderContact()}
          
          {/* Custom Content */}
          {config.customContent}
        </div>
        
        {/* Footer */}
        {config.footer && (
          <div style={{ 
            marginTop: 'auto', 
            paddingTop: errorTheme.spacing.xl,
            borderTop: `1px solid ${errorTheme.colors.border.primary}`,
            width: '100%',
            textAlign: 'center'
          }}>
            {config.footer}
          </div>
        )}
      </div>
    );
  }
}

export default ErrorPage;
