import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import { Loader } from '../../atoms/Loader';
import type { ISearchInputProps, ISearchInputState, ISearchSuggestion } from './interfaces/ISearchInput';
import {
  searchInputContainer,
  searchInputField,
  suggestionsDropdown,
  suggestionItem,
  loadingContainer,
  noSuggestions,
  errorMessage as errorMessageStyles
} from './styles/SearchInput.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Input from '../../atoms/Input';
import StatusIndicator from '../../atoms/StatusIndicator';
import { Loader } from '../../atoms/Loader';

/**
 * SearchInput Molecule Component
 * 
 * Enterprise-grade search input component with atomic composition.
 * Refactored to use Input, StatusIndicator, and Loader atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class SearchInput extends PureComponent<ISearchInputProps, ISearchInputState> {
  private searchTimeout: number | null = null;
  private inputRef = createRef<HTMLInputElement>();

  constructor(props: ISearchInputProps) {
    super(props);
    this.state = {
      query: '',
      suggestions: [],
      isLoading: false,
      errorMessage: null,
      isDropdownOpen: false,
      selectedIndex: -1
    };
  }

  componentDidMount(): void {
    if (this.props.autoFocus && this.inputRef.current) {
      this.inputRef.current.focus();
    }
  }

  componentWillUnmount(): void {
    this.clearSearchTimeout();
  }

  /**
   * Clear search timeout
   */
  private clearSearchTimeout = (): void => {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
      this.searchTimeout = null;
    }
  };

  /**
   * Debounced search
   */
  private debouncedSearch = (query: string): void => {
    const { debounceMs = 300, minQueryLength = 2, onSearch } = this.props;

    this.clearSearchTimeout();

    if (query.length < minQueryLength) {
      this.setState({
        suggestions: [],
        isDropdownOpen: false,
        isLoading: false
      });
      return;
    }

    if (!onSearch) {
      return;
    }

    this.setState({ isLoading: true, errorMessage: null });

    this.searchTimeout = window.setTimeout(async () => {
      try {
        const suggestions = await onSearch(query);
        const { maxSuggestions = 10 } = this.props;

        this.setState({
          suggestions: suggestions.slice(0, maxSuggestions),
          isLoading: false,
          isDropdownOpen: suggestions.length > 0 && this.props.showSuggestions
        });
      } catch (error) {
        this.setState({
          suggestions: [],
          isLoading: false,
          errorMessage: 'Search failed. Please try again.',
          isDropdownOpen: false
        });
      }
    }, debounceMs);
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const query = event.target.value;

    this.setState({
      query,
      selectedIndex: -1,
      errorMessage: null
    });

    if (this.props.onQueryChange) {
      this.props.onQueryChange(query);
    }

    this.debouncedSearch(query);
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (): void => {
    if (this.state.suggestions.length > 0 && this.props.showSuggestions) {
      this.setState({ isDropdownOpen: true });
    }

    if (this.props.onFocus) {
      this.props.onFocus();
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (): void => {
    // Delay closing dropdown to allow click on suggestions
    setTimeout(() => {
      this.setState({ isDropdownOpen: false });
    }, 150);

    if (this.props.onBlur) {
      this.props.onBlur();
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    const { suggestions, selectedIndex, isDropdownOpen } = this.state;
    const { onSuggestionSelect } = this.props;

    if (!isDropdownOpen || suggestions.length === 0) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.setState({
          selectedIndex: selectedIndex < suggestions.length - 1 ? selectedIndex + 1 : 0
        });
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.setState({
          selectedIndex: selectedIndex > 0 ? selectedIndex - 1 : suggestions.length - 1
        });
        break;
      case 'Enter':
        event.preventDefault();
        if (selectedIndex >= 0 && onSuggestionSelect) {
          onSuggestionSelect(suggestions[selectedIndex]);
        }
        this.setState({ isDropdownOpen: false });
        break;
      case 'Escape':
        this.setState({ isDropdownOpen: false });
        break;
    }
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ISearchSuggestion): void => {
    const { onSuggestionSelect } = this.props;

    if (onSuggestionSelect) {
      onSuggestionSelect(suggestion);
    }

    this.setState({
      isDropdownOpen: false,
      query: suggestion.text
    });
  };

  /**
   * Get search input CSS classes
   */
  private getSearchInputClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className } = this.props;
    const { isDropdownOpen } = this.state;

    return css`
      ${searchInputContainer({ theme })}
      ${isDropdownOpen && css`
        .search-input-field {
          border-bottom-left-radius: ${theme.radius.md};
          border-bottom-right-radius: 0;
          border-bottom-left-radius: 0;
        }
      `}
      ${className || ''}
    `;
  };

  /**
   * Render suggestions
   */
  private renderSuggestions = (): ReactNode => {
    const { theme } = this.props;
    const { suggestions, selectedIndex, isDropdownOpen } = this.state;

    if (!isDropdownOpen || suggestions.length === 0) {
      return null;
    }

    return (
      <Container variant="default" className={css`
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.neutral[200]};
        border-top: none;
        border-radius: 0 0 ${theme.radius.md} ${theme.radius.md} 0;
        box-shadow: ${theme.shadows.lg};
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
      `}>
        {suggestions.map((suggestion, index) => (
          <Button
            key={suggestion.id || index}
            variant="ghost"
            size="sm"
            theme={theme}
            className={css`
              ${suggestionItem({ theme, isSelected: selectedIndex === index })}
              &:hover {
                background-color: ${theme.colors.neutral[100]};
              }
              width: 100%;
              justify-content: flex-start;
            `}
            onClick={() => this.handleSuggestionClick(suggestion)}
            role="option"
            aria-selected={selectedIndex === index}
          >
            <Text variant="body2">{suggestion.text}</Text>
          </Button>
        ))}
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;
    const { isLoading } = this.state;

    if (!isLoading) return null;

    return (
      <Container variant="default" className={loadingContainer({ theme, variant: 'default' })}>
        <Loader size="sm" theme={theme} />
      </Container>
    );
  };

  /**
   * Render error message
   */
  private renderError = (): ReactNode => {
    const { theme } = this.props;
    const { errorMessage } = this.state;

    if (!errorMessage) return null;

    const errorStyles = errorMessageStyles({ theme });

    return (
      <Container variant="default" className={errorStyles}>
        <Text variant="body2">{errorMessage}</Text>
      </Container>
    );
  };

  render(): ReactNode {
    const {
      theme,
      placeholder = 'Search...',
      className,
      testId,
      disabled = false,
      showSuggestions = true,
      minQueryLength = 2,
      maxSuggestions = 10,
      debounceMs = 300,
      autoFocus = false,
      ...rest
    } = this.props;

    const { query, isDropdownOpen } = this.state;

    return (
      <Container variant="default"
        test-id={testId}
        className={this.getSearchInputClasses()}
        role="combobox"
        aria-expanded={isDropdownOpen}
        aria-haspopup="listbox"
      >
        <Container variant="default" className={css`
          position: relative;
        `}>
          <Input
            theme={theme}
            ref={this.inputRef}
            type="text"
            value={query}
            placeholder={placeholder}
            disabled={disabled}
            className={css`
              width: 100%;
              padding: ${theme.spacing.md} ${theme.spacing.lg};
              border: 1px solid ${theme.colors.neutral[300]};
              border-radius: ${theme.radius.md};
              font-size: ${theme.typography.fontSize.base};
              font-family: ${theme.typography.fontFamily.sans[0]};
              background-color: ${theme.colors.background.primary};
              color: ${theme.colors.text.primary};
              outline: none;
              transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
              
              &:focus {
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
              }
              
              &:disabled {
                opacity: 0.6;
                cursor: not-allowed;
                background-color: ${theme.colors.neutral[100]};
              }
              
              &::placeholder {
                color: ${theme.colors.text.secondary};
              }
            `}
            onChange={this.handleInputChange}
            onFocus={this.handleInputFocus}
            onBlur={this.handleInputBlur}
            onKeyDown={this.handleKeyDown}
            aria-label={placeholder}
            aria-autocomplete="list"
            {...rest}
          />

          {this.renderLoading()}
          {this.renderSuggestions()}
        </Container>

        {this.renderError()}
      </Container>
    );
  }

  /**
   * Handle input blur
   */
  private handleInputBlur = (): void => {
    // Delay closing dropdown to allow suggestion clicks
    setTimeout(() => {
      this.safeSetState({ isDropdownOpen: false });
    }, 150);
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ISearchSuggestion): void => {
    const { clearOnSelect = true, onSuggestionClick } = this.props;

    if (clearOnSelect) {
      this.safeSetState({
        query: '',
        suggestions: [],
        isDropdownOpen: false
      });
    } else {
      this.safeSetState({
        query: suggestion.text,
        isDropdownOpen: false
      });
    }

    if (onSuggestionClick) {
      onSuggestionClick(suggestion);
    }

    if (this.inputRef.current) {
      this.inputRef.current.blur();
    }
  };

  /**
   * Handle key down events
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { selectedIndex, suggestions, isDropdownOpen } = this.state;

    if (!isDropdownOpen || suggestions.length === 0) {
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.safeSetState({
          selectedIndex: selectedIndex < suggestions.length - 1 ? selectedIndex + 1 : 0
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        this.safeSetState({
          selectedIndex: selectedIndex > 0 ? selectedIndex - 1 : suggestions.length - 1
        });
        break;

      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length && suggestions[selectedIndex]) {
          this.handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        this.safeSetState({ isDropdownOpen: false });
        break;
    }
  };

  /**
   * Clear search
   */
  private clearSearch = (): void => {
    this.safeSetState({
      query: '',
      suggestions: [],
      isDropdownOpen: false,
      selectedIndex: -1,
      errorMessage: null
    });

    this.clearSearchTimeout();

    if (this.props.onQueryChange) {
      this.props.onQueryChange('');
    }

    if (this.inputRef.current) {
      this.inputRef.current.focus();
    }
  };

  /**
   * Get suggestion icon
   */
  private getSuggestionIcon = (type: ISearchSuggestion['type']): string => {
    const icons = {
      page: '📄',
      user: '👤',
      content: '📝',
      tag: '🏷️'
    };

    return icons[type] || '🔍';
  };

  /**
   * Render suggestions dropdown
   */
  private rendersuggestionsDropdown = (theme: ThemeTokens): React.ReactNode => {
    const { suggestions, isLoading, errorMessage, selectedIndex, isDropdownOpen } = this.state;

    if (!isDropdownOpen) {
      return null;
    }

    return (
      <Container variant="default" className={cx(suggestionsDropdown({ theme, variant: 'default' }))}>
        {/* Loading State */}
        {isLoading && (
          <Container variant="default" className={cx(loadingContainer({ theme, variant: 'default' }))}>
            <Loader size="sm" color="primary" />
            <Text variant="body2" style={{ marginLeft: '8px', color: theme?.colors?.text?.secondary }}>
              Searching...
            </Text>
          </Container>
        )}

        {/* Error State */}
        {errorMessage && (
          <StatusIndicator
            theme={theme}
            status="error"
            text={errorMessage}
            position="inline"
            size="sm"
            variant="subtle"
            className={cx(errorMessageStyles({ theme }))}
            role="alert"
          />
        )}

        {/* Suggestions */}
        {!isLoading && !errorMessage && suggestions.length === 0 && (
          <Container variant="default" className={cx(noSuggestions({ theme }))}>
            <Text variant="body2">No suggestions found</Text>
          </Container>
        )}

        {!isLoading && !errorMessage && suggestions.length > 0 && (
          <div role="listbox">
            {suggestions.map((suggestion, index) => (
              <Button
                key={suggestion.id}
                variant="ghost"
                size="sm"
                theme={theme}
                role="option"
                aria-selected={selectedIndex === index}
                className={cx(suggestionItem({ theme, isSelected: selectedIndex === index }))}
                onClick={() => this.handleSuggestionClick(suggestion)}
              >
                <Container variant="default" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Text variant="body1" style={{ fontSize: '18px' }}>
                    {this.getSuggestionIcon(suggestion.type)}
                  </Text>
                  <Container variant="default" style={{ flex: 1 }}>
                    <Text variant="body2" style={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: theme?.colors?.text?.primary
                    }}>
                      {suggestion.text}
                    </Text>
                    {suggestion.metadata && (
                      <Text variant="caption" style={{
                        fontSize: '12px',
                        color: theme?.colors?.text?.tertiary,
                        marginTop: '4px'
                      }}>
                        {suggestion.metadata.category || suggestion.type}
                      </Text>
                    )}
                  </Container>
                </Container>
              </Button>
            ))}
          </div>
        )}
      </Container>
    );
  };

  protected override renderContent(): React.ReactNode {
    const {
      placeholder = 'Search...',
      disabled = false,
      className = '',
      theme
    } = this.props;

    const { query, isLoading } = this.state;

    return (
      <Container variant="default" className={cx(searchInputContainer({ theme }), className)}>
        {/* Search Input */}
        <Container variant="default" style={{ position: 'relative' }}>
          <input
            ref={this.inputRef}
            className={cx(searchInputField({ theme, variant: 'default', size: 'md' }))}
            type="text"
            value={query}
            onChange={this.handleInputChange}
            onFocus={this.handleInputFocus}
            onBlur={this.handleInputBlur}
            onKeyDown={this.handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            aria-label="Search"
            role="combobox"
            aria-expanded={this.state.isDropdownOpen}
            aria-autocomplete="list"
          />

          {/* Loading Indicator */}
          {isLoading && (
            <Container variant="default" className={cx(loadingContainer({ theme, variant: 'default' }))}>
              <Loader size="sm" color="primary" />
            </Container>
          )}

          {/* Clear Button */}
          {!isLoading && query && (
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              onClick={this.clearSearch}
              className={cx(loadingContainer({ theme, variant: 'default' }))}
              aria-label="Clear search"
              style={{ cursor: 'pointer', color: theme?.colors?.text?.tertiary }}
            >
              <Text variant="body2">✕</Text>
            </Button>
          )}

          {/* Search Icon */}
          {!isLoading && !query && (
            <Container variant="default" className={cx(loadingContainer({ theme, variant: 'default' }))}>
              <Text variant="body1">🔍</Text>
            </Container>
          )}
        </Container>

        {/* Suggestions Dropdown */}
        {this.rendersuggestionsDropdown(theme)}
      </Container>
    );
  }
}

export default SearchInput;
