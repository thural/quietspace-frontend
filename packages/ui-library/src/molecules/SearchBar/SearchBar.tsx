/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ISearchBarProps, ISearchBarState, ISearchBarSuggestion } from './interfaces/ISearchBar';
import {
  createSearchBarStyles,
  createResponsiveStyles,
  createSearchBarAnimations
} from './styles/SearchBar.styles';

/**
 * SearchBar Component
 * 
 * Enterprise-grade search bar component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class SearchBar extends React.PureComponent<ISearchBarProps, ISearchBarState> {
  private debounceTimer: NodeJS.Timeout | null = null;
  private inputRef = React.createRef<HTMLInputElement>();

  static defaultProps: Partial<ISearchBarProps> = {
    placeholder: 'Search...',
    defaultValue: '',
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    showClear: true,
    showSearch: false,
    showSuggestions: true,
    autoFocus: false,
    debounce: 300,
    maxSuggestions: 10,
    suggestions: [],
    searchIcon: '🔍',
    clearIcon: '✕',
    loadingIcon: '⏳',
    noResultsMessage: 'No results found',
    ariaLive: 'polite'
  };

  constructor(props: ISearchBarProps) {
    super(props);

    this.state = {
      isMounted: false,
      value: props.value || props.defaultValue || '',
      suggestionsVisible: false,
      highlightedIndex: -1,
      debouncedValue: props.value || props.defaultValue || ''
    };
  }

  /**
   * Component did mount - set up search bar
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });

    if (this.props.autoFocus && this.inputRef.current) {
      this.inputRef.current.focus();
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ISearchBarProps): void {
    const { value, suggestions } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value && value !== undefined) {
      this.setState({
        value,
        debouncedValue: value
      });
    }

    if (prevProps.suggestions !== suggestions) {
      this.setState({ highlightedIndex: -1 });
    }
  }

  /**
   * Component will unmount - clean up search bar
   */
  public override componentWillUnmount(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  }

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, onChange, debounce } = this.props;
    const value = event.target.value;

    if (disabled) return;

    this.setState({ value });

    // Debounce search
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      this.setState({ debouncedValue: value });
      onChange?.(value);
    }, debounce);
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { showSuggestions, onFocus } = this.props;

    if (showSuggestions) {
      this.setState({ suggestionsVisible: true });
    }

    onFocus?.(event);
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur } = this.props;

    // Delay hiding suggestions to allow click events
    setTimeout(() => {
      this.setState({ suggestionsVisible: false });
    }, 200);

    onBlur?.(event);
  };

  /**
   * Handle input key press
   */
  private handleInputKeyPress = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    const { onKeyPress, onSearch } = this.props;
    const { value } = this.state;

    switch (event.key) {
      case 'Enter':
        event.preventDefault();
        this.handleSearch();
        break;
      case 'Escape':
        this.setState({ suggestionsVisible: false });
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.handleArrowDown();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.handleArrowUp();
        break;
    }

    onKeyPress?.(event);
  };

  /**
   * Handle search
   */
  private handleSearch = (): void => {
    const { onSearch } = this.props;
    const { value } = this.state;

    onSearch?.(value);
    this.setState({ suggestionsVisible: false });
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { disabled, onClear, onChange } = this.props;

    if (disabled) return;

    this.setState({
      value: '',
      debouncedValue: '',
      suggestionsVisible: false
    });

    onClear?.();
    onChange?.('');
  };

  /**
   * Handle arrow down
   */
  private handleArrowDown = (): void => {
    const { suggestions = [] } = this.props;
    const { highlightedIndex } = this.state;

    if (suggestions.length === 0) return;

    const nextIndex = highlightedIndex < suggestions.length - 1
      ? highlightedIndex + 1
      : 0;

    this.setState({ highlightedIndex: nextIndex });
  };

  /**
   * Handle arrow up
   */
  private handleArrowUp = (): void => {
    const { suggestions = [] } = this.props;
    const { highlightedIndex } = this.state;

    if (suggestions.length === 0) return;

    const prevIndex = highlightedIndex > 0
      ? highlightedIndex - 1
      : suggestions.length - 1;

    this.setState({ highlightedIndex: prevIndex });
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ISearchBarSuggestion): void => {
    const { onSuggestionSelect, onChange } = this.props;

    this.setState({
      value: suggestion.value,
      debouncedValue: suggestion.value,
      suggestionsVisible: false
    });

    onChange?.(suggestion.value);
    onSuggestionSelect?.(suggestion);

    if (suggestion.onClick) {
      suggestion.onClick(suggestion);
    }
  };

  /**
   * Render search icon
   */
  private renderSearchIcon = (): ReactNode => {
    const { showSearch, searchIcon } = this.props;

    if (!showSearch) return null;

    return (
      <span className="searchbar-icon">
        {searchIcon}
      </span>
    );
  };

  /**
   * Render clear button
   */
  private renderClearButton = (): ReactNode => {
    const { showClear, clearIcon, disabled } = this.props;
    const { value } = this.state;

    if (!showClear || !value || disabled) return null;

    return (
      <button
        type="button"
        className="searchbar-clear"
        onClick={this.handleClear}
        aria-label="Clear search"
      >
        {clearIcon}
      </button>
    );
  };

  /**
   * Render search button
   */
  private renderSearchButton = (): ReactNode => {
    const { showSearch, searchIcon, disabled, loading } = this.props;

    if (!showSearch) return null;

    return (
      <button
        type="button"
        className="searchbar-search"
        onClick={this.handleSearch}
        disabled={disabled || loading}
        aria-label="Search"
      >
        {loading ? this.renderLoadingIcon() : searchIcon}
      </button>
    );
  };

  /**
   * Render loading icon
   */
  private renderLoadingIcon = (): ReactNode => {
    const { loadingIcon } = this.props;

    return (
      <span className="searchbar-loading">
        {loadingIcon}
      </span>
    );
  };

  /**
   * Render input
   */
  private renderInput = (): ReactNode => {
    const { placeholder, disabled, autoFocus, inputRender } = this.props;
    const { value } = this.state;

    if (inputRender) {
      return inputRender({
        value,
        placeholder,
        disabled,
        autoFocus,
        onChange: this.handleInputChange,
        onFocus: this.handleInputFocus,
        onBlur: this.handleInputBlur,
        onKeyPress: this.handleInputKeyPress,
        ref: this.inputRef
      });
    }

    return (
      <input
        ref={this.inputRef}
        type="text"
        className="searchbar-input"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        onChange={this.handleInputChange}
        onFocus={this.handleInputFocus}
        onBlur={this.handleInputBlur}
        onKeyPress={this.handleInputKeyPress}
        aria-label="Search input"
      />
    );
  };

  /**
   * Render suggestions
   */
  private renderSuggestions = (): ReactNode => {
    const { suggestions = [], maxSuggestions, noResultsMessage, suggestionRender } = this.props;
    const { suggestionsVisible, highlightedIndex, debouncedValue } = this.state;

    if (!suggestionsVisible || !debouncedValue) return null;

    const filteredSuggestions = suggestions.slice(0, maxSuggestions);

    if (filteredSuggestions.length === 0) {
      return (
        <div className="searchbar-suggestions">
          <div className="searchbar-no-results">
            {noResultsMessage}
          </div>
        </div>
      );
    }

    return (
      <div className="searchbar-suggestions">
        {filteredSuggestions.map((suggestion, index) => {
          if (suggestionRender) {
            return suggestionRender(suggestion, index);
          }

          return (
            <div
              key={suggestion.key}
              className={`searchbar-suggestion ${highlightedIndex === index ? 'highlighted' : ''}`}
              onClick={() => this.handleSuggestionClick(suggestion)}
              role="option"
              aria-selected={highlightedIndex === index}
            >
              {suggestion.icon && (
                <span className="searchbar-suggestion-icon">
                  {suggestion.icon}
                </span>
              )}
              <div className="searchbar-suggestion-content">
                {suggestion.category && (
                  <div className="searchbar-suggestion-category">
                    {suggestion.category}
                  </div>
                )}
                <div className="searchbar-suggestion-label">
                  {suggestion.label}
                </div>
                {suggestion.description && (
                  <div className="searchbar-suggestion-description">
                    {suggestion.description}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 SearchBar Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      disabled = false,
      loading = false,
      showClear = true,
      showSearch = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    const searchBarStyles = createSearchBarStyles(theme, {
      variant,
      size,
      disabled,
      loading,
      showClear,
      showSearch
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createSearchBarAnimations();

    return (
      <div
        className={css`${searchBarStyles} ${responsiveStyles} ${animations}`}
        role="search"
        aria-label={ariaLabel || 'Search'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className={`searchbar-container ${className || ''}`}>
          {this.renderSearchIcon()}
          {this.renderInput()}
          {this.renderClearButton()}
          {this.renderSearchButton()}
        </div>
        {this.renderSuggestions()}
      </div>
    );
  }
}

export default SearchBar;
