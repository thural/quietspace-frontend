/**
 * Error Page Component
 * 
 * Enterprise-grade error page layouts with 404, 500,
 * and maintenance page templates with search and suggestions.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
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
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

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
      return (
        <Container variant="default" className={illustrationStyles}>
          {typeof illustration === 'string' ? (
            <Image
              theme={theme}
              src={illustration}
              alt="Error illustration"
              fit="contain"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          ) : (
            illustration
          )}
        </Container>
      );
    }
    
    return <Container variant="default" className={illustrationStyles} />;
  };

  /**
   * Render error content
   */
  private renderContent = (): React.ReactNode => {
    const { theme, config } = this.props;
    const { title, subtitle, description, code } = config;
    
    const contentStyles = createErrorContentStyles(theme);
    
    return (
      <Container variant="default" className={contentStyles}>
        {code && (
          <Container variant="default" className="error-code">
            <Text variant="body2">{code}</Text>
          </Container>
        )}
        
        {title && (
          <Text variant="h1" className="error-title">{title}</Text>
        )}
        
        {subtitle && (
          <Text variant="body1" className="error-subtitle">{subtitle}</Text>
        )}
        
        {description && (
          <Text variant="body2" className="error-description">{description}</Text>
        )}
      </Container>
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
      <Container variant="default" className={searchStyles}>
        <Container variant="default" style={{ position: 'relative' }}>
          <input
            type="text"
            className="search-input"
            placeholder={searchPlaceholder || 'Search for help...'}
            value={searchQuery}
            onChange={(e) => this.handleSearchChange(e.target.value)}
            onFocus={this.handleSearchFocus}
            onBlur={this.handleSearchBlur}
          />
          <Button
            variant="ghost"
            size="sm"
            className="search-button"
            theme={theme}
          >
            <Text variant="body2">🔍</Text>
          </Button>
          
          {searchActive && searchResults.length > 0 && (
            <Container variant="default" className="search-results">
              {searchResults.map(result => (
                <Container
                  key={result.id}
                  variant="default"
                  className="suggestion-item"
                  onClick={() => this.handleSuggestionClick(result)}
                >
                  {result.icon && <Text variant="body2" className="suggestion-icon">{result.icon}</Text>}
                  <Container variant="default" className="suggestion-content">
                    <Text variant="body1" className="suggestion-title">{result.title}</Text>
                    {result.description && (
                      <Text variant="body2" className="suggestion-description">{result.description}</Text>
                    )}
                  </Container>
                  {result.external && <Text variant="body2" className="suggestion-external">↗</Text>}
                </Container>
              ))}
            </Container>
          )}
        </Container>
      </Container>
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
      <Container variant="default" className={suggestionsStyles}>
        <Text variant="h2" className="suggestions-title">Helpful Links</Text>
        <Container variant="default" className="suggestions-grid">
          {suggestions.map(suggestion => (
            <Container
              key={suggestion.id}
              variant="default"
              className="suggestion-item"
              onClick={() => this.handleSuggestionClick(suggestion)}
            >
              {suggestion.icon && <Text variant="body2" className="suggestion-icon">{suggestion.icon}</Text>}
              <Container variant="default" className="suggestion-content">
                <Text variant="body1" className="suggestion-title">{suggestion.title}</Text>
                {suggestion.description && (
                  <Text variant="body2" className="suggestion-description">{suggestion.description}</Text>
                )}
              </Container>
              {suggestion.external && <Text variant="body2" className="suggestion-external">↗</Text>}
            </Container>
          ))}
        </Container>
      </Container>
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
      <Container variant="default" className={actionsStyles}>
        {actions.map(action => (
          <Button
            key={action.id}
            variant={action.type === 'primary' ? 'primary' : 'secondary'}
            size="md"
            onClick={() => this.handleActionClick(action)}
            disabled={action.disabled}
            loading={action.loading}
            theme={theme}
            className={`action-button ${action.type || 'secondary'}`}
          >
            {action.loading && <Text variant="body2">⟳</Text>}
            {action.icon && <Text variant="body2">{action.icon}</Text>}
            <Text variant="body2">{action.label}</Text>
          </Button>
        ))}
      </Container>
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
      <Container variant="default" className={contactStyles}>
        <Text variant="h2" className="contact-title">Need Help?</Text>
        {contact.helpText && (
          <Text variant="body1" className="contact-text">{contact.helpText}</Text>
        )}
        <Container variant="default" className="contact-links">
          {contact.email && (
            <Button
              variant="ghost"
              size="sm"
              href={`mailto:${contact.email}`}
              className="contact-link"
              theme={theme}
            >
              <Text variant="body2">📧 {contact.email}</Text>
            </Button>
          )}
          {contact.phone && (
            <Button
              variant="ghost"
              size="sm"
              href={`tel:${contact.phone}`}
              className="contact-link"
              theme={theme}
            >
              <Text variant="body2">📞 {contact.phone}</Text>
            </Button>
          )}
          {contact.supportUrl && (
            <Button
              variant="ghost"
              size="sm"
              href={contact.supportUrl}
              className="contact-link"
              theme={theme}
            >
              <Text variant="body2">💬 Support Center</Text>
            </Button>
          )}
        </Container>
      </Container>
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
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
        data-error-type={config.type}
        data-error-variant={config.variant}
      >
        <Container variant="default" className={sectionStyles}>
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
        </Container>
        
        {/* Footer */}
        {config.footer && (
          <Container variant="default" style={{ 
            marginTop: 'auto', 
            paddingTop: errorTheme.spacing.xl,
            borderTop: `1px solid ${errorTheme.colors.border.primary}`,
            width: '100%',
            textAlign: 'center'
          }}>
            {config.footer}
          </Container>
        )}
      </Container>
    );
  }
}

export default ErrorPage;
