/**
 * Search Input Container Component
 * 
 * Enterprise container component that manages search input state and business logic.
 * Handles debounced search, keyboard navigation, and user interactions while keeping the
 * SearchInput component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ChangeEvent, KeyboardEvent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import SearchInput, { ISearchInputProps, ISearchSuggestion } from './SearchInput';

/**
 * Search Input Container Props Interface
 */
export interface ISearchInputContainerProps extends Omit<ISearchInputProps, 'mounted' | 'query' | 'suggestions' | 'isLoading' | 'errorMessage' | 'isDropdownOpen' | 'selectedIndex' | 'showSuggestionsState' | 'onQueryChangeHandler' | 'onSuggestionClickHandler' | 'onClearHandler' | 'onKeyDownHandler' | 'onFocusHandler' | 'onBlurHandler'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable debounced search */
  enableDebounce?: boolean;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Form integration handler */
  onFormChange?: (name: string, value: string) => void;
  /** Field name for form integration */
  name?: string;
}

/**
 * Search Input Container State Interface
 */
export interface ISearchInputContainerState {
  mounted: boolean;
  query: string;
  suggestions: ISearchSuggestion[];
  isLoading: boolean;
  errorMessage: string | null;
  isDropdownOpen: boolean;
  selectedIndex: number;
  showSuggestions: boolean;
  debounceTimer: NodeJS.Timeout | null;
  hasError: boolean;
}

/**
 * Search Input Container Component
 * 
 * Enterprise container component that manages all search input business logic
 * including debounced search, keyboard navigation, and user interactions.
 */
export class SearchInputContainer extends PureComponent<ISearchInputContainerProps, ISearchInputContainerState> {

  static defaultProps: Partial<ISearchInputContainerProps> = {
    placeholder: 'Search...',
    disabled: false,
    debounceMs: 300,
    minQueryLength: 2,
    maxSuggestions: 10,
    showSuggestions: true,
    autoFocus: false,
    clearOnSelect: true,
    enableDebounce: true,
    testId: 'search-input-container',
    className: '',
  };

  constructor(props: ISearchInputContainerProps) {
    super(props);

    this.state = {
      mounted: false,
      query: '',
      suggestions: [],
      isLoading: false,
      errorMessage: null,
      isDropdownOpen: false,
      selectedIndex: -1,
      showSuggestions: false,
      debounceTimer: null,
      hasError: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
  }

  /**
   * Component did update lifecycle
   * @param {ISearchInputContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: ISearchInputContainerProps): void {
    const { showSuggestions: prevShowSuggestions } = prevProps;
    const { showSuggestions } = this.props;

    // Handle suggestions visibility change
    if (showSuggestions !== prevShowSuggestions) {
      this.setState({ showSuggestions: showSuggestions || false });
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    const { debounceTimer } = this.state;

    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
  };

  /**
   * Debounced search function
   */
  private debouncedSearch = (query: string): void => {
    const { debounceMs, enableDebounce, onSearch, minQueryLength } = this.props;
    const { debounceTimer } = this.state;

    // Clear existing timer
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    if (enableDebounce) {
      // Set new timer
      const timer = setTimeout(() => {
        this.performSearch(query);
      }, debounceMs || 300);

      this.setState({ debounceTimer: timer });
    } else {
      // Immediate search
      this.performSearch(query);
    }
  };

  /**
   * Perform actual search
   */
  private performSearch = async (query: string): Promise<void> => {
    const { onSearch, minQueryLength, maxSuggestions } = this.props;

    if (!query || query.length < (minQueryLength || 2)) {
      this.setState({
        suggestions: [],
        isLoading: false,
        isDropdownOpen: false,
        errorMessage: null,
        hasError: false
      });
      return;
    }

    this.setState({ isLoading: true, errorMessage: null, hasError: false });

    try {
      if (onSearch) {
        const suggestions = await onSearch(query);
        const limitedSuggestions = suggestions.slice(0, maxSuggestions || 10);

        this.setState({
          suggestions: limitedSuggestions,
          isLoading: false,
          isDropdownOpen: limitedSuggestions.length > 0,
          selectedIndex: -1
        });
      }
    } catch (error) {
      this.setState({
        suggestions: [],
        isLoading: false,
        isDropdownOpen: false,
        errorMessage: error instanceof Error ? error.message : 'Search failed',
        hasError: true
      });
    }
  };

  /**
   * Handle query change
   */
  private handleQueryChange = (query: string): void => {
    const { onQueryChange, onAnalytics, onFormChange, name } = this.props;

    this.setState({ query, selectedIndex: -1 });

    if (onQueryChange) {
      onQueryChange(query);
    }

    if (onAnalytics) {
      onAnalytics('search_query_change', {
        timestamp: new Date(),
        query,
        fieldName: name
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, query);
    }

    // Trigger debounced search
    this.debouncedSearch(query);
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ISearchSuggestion): void => {
    const { onSuggestionClick, clearOnSelect, onAnalytics, onFormChange, name } = this.props;

    const newQuery = clearOnSelect ? '' : suggestion.text;

    this.setState({
      query: newQuery,
      isDropdownOpen: false,
      selectedIndex: -1,
      suggestions: []
    });

    if (onSuggestionClick) {
      onSuggestionClick(suggestion);
    }

    if (onAnalytics) {
      onAnalytics('search_suggestion_click', {
        timestamp: new Date(),
        suggestion: {
          id: suggestion.id,
          text: suggestion.text,
          type: suggestion.type
        },
        fieldName: name
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, newQuery);
    }
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { onAnalytics, onFormChange, name } = this.props;

    this.setState({
      query: '',
      suggestions: [],
      isDropdownOpen: false,
      selectedIndex: -1,
      errorMessage: null,
      hasError: false
    });

    if (onAnalytics) {
      onAnalytics('search_clear', {
        timestamp: new Date(),
        fieldName: name
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, '');
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    const { suggestions, selectedIndex, isDropdownOpen } = this.state;
    const { onAnalytics, name } = this.props;

    if (!isDropdownOpen || suggestions.length === 0) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        const nextIndex = selectedIndex < suggestions.length - 1 ? selectedIndex + 1 : 0;
        this.setState({ selectedIndex: nextIndex });

        if (onAnalytics) {
          onAnalytics('search_keyboard_navigation', {
            timestamp: new Date(),
            action: 'arrow_down',
            selectedIndex: nextIndex,
            fieldName: name
          });
        }
        break;

      case 'ArrowUp':
        event.preventDefault();
        const prevIndex = selectedIndex > 0 ? selectedIndex - 1 : suggestions.length - 1;
        this.setState({ selectedIndex: prevIndex });

        if (onAnalytics) {
          onAnalytics('search_keyboard_navigation', {
            timestamp: new Date(),
            action: 'arrow_up',
            selectedIndex: prevIndex,
            fieldName: name
          });
        }
        break;

      case 'Enter':
        event.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          this.handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;

      case 'Escape':
        event.preventDefault();
        this.setState({
          isDropdownOpen: false,
          selectedIndex: -1
        });
        break;

      default:
        break;
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { query, suggestions } = this.state;
    const { onAnalytics, name } = this.props;

    this.setState({
      isDropdownOpen: suggestions.length > 0,
      showSuggestions: true
    });

    if (onAnalytics) {
      onAnalytics('search_focus', {
        timestamp: new Date(),
        query,
        fieldName: name
      });
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onAnalytics, name } = this.props;

    // Delay closing dropdown to allow suggestion clicks
    setTimeout(() => {
      this.setState({
        isDropdownOpen: false,
        selectedIndex: -1
      });
    }, 200);

    if (onAnalytics) {
      onAnalytics('search_blur', {
        timestamp: new Date(),
        fieldName: name
      });
    }
  };

  /**
   * Get current query
   */
  public getQuery = (): string => {
    return this.state.query;
  };

  /**
   * Set query
   */
  public setQuery = (query: string): void => {
    this.handleQueryChange(query);
  };

  /**
   * Get current suggestions
   */
  public getSuggestions = (): ISearchSuggestion[] => {
    return this.state.suggestions;
  };

  /**
   * Get selected suggestion
   */
  public getSelectedSuggestion = (): ISearchSuggestion | null => {
    const { suggestions, selectedIndex } = this.state;

    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      return suggestions[selectedIndex];
    }

    return null;
  };

  /**
   * Clear search
   */
  public clear = (): void => {
    this.handleClear();
  };

  /**
   * Focus the input
   */
  public focus = (): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"] input`) as HTMLElement;

    if (element) {
      element.focus();
    }
  };

  /**
   * Blur the input
   */
  public blur = (): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"] input`) as HTMLElement;

    if (element) {
      element.blur();
    }
  };

  /**
   * Get loading state
   */
  public isLoading = (): boolean => {
    return this.state.isLoading;
  };

  /**
   * Get error state
   */
  public getErrorState = (): { hasError: boolean; errorMessage?: string } => {
    return {
      hasError: this.state.hasError,
      errorMessage: this.state.errorMessage || undefined
    };
  };

  /**
   * Get accessibility label
   */
  public getAccessibilityLabel = (): string => {
    const { placeholder } = this.props;
    const { query, suggestions, hasError, errorMessage } = this.state;

    let accessibilityLabel = placeholder || 'Search input';

    if (query) {
      accessibilityLabel += `, current query: ${query}`;
    }

    if (suggestions.length > 0) {
      accessibilityLabel += `, ${suggestions.length} suggestions available`;
    }

    if (hasError && errorMessage) {
      accessibilityLabel += `, error: ${errorMessage}`;
    }

    return accessibilityLabel;
  };

  /**
   * Render SearchInput container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableDebounce, onAnalytics, onFormChange, name, ...searchInputProps } = this.props;
    const { mounted, query, suggestions, isLoading, errorMessage, isDropdownOpen, selectedIndex, showSuggestions } = this.state;

    if (!theme) {
      throw new Error('SearchInputContainer component requires a theme prop');
    }

    return (
      <div className="search-input-container-wrapper">
        <SearchInput
          {...searchInputProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          query={query}
          suggestions={suggestions}
          isLoading={isLoading}
          errorMessage={errorMessage}
          isDropdownOpen={isDropdownOpen}
          selectedIndex={selectedIndex}
          showSuggestionsState={showSuggestions}
          onQueryChangeHandler={this.handleQueryChange}
          onSuggestionClickHandler={this.handleSuggestionClick}
          onClearHandler={this.handleClear}
          onKeyDownHandler={this.handleKeyDown}
          onFocusHandler={this.handleFocus}
          onBlurHandler={this.handleBlur}
        />

        {/* Search Status */}
        <div className="search-status">
          <div className="status-indicator">
            <span className={`status-badge ${isLoading ? 'loading' : this.state.hasError ? 'error' : 'ready'}`}>
              {isLoading ? '🔍 Searching...' : this.state.hasError ? '❌ Error' : '✅ Ready'}
            </span>
            {query && (
              <span className="query-info">
                Query: "{query}" ({suggestions.length} results)
              </span>
            )}
          </div>
        </div>

        {/* Accessibility Announcements */}
        <div className="sr-only" role="status" aria-live="polite">
          {isLoading && 'Searching...'}
          {this.state.hasError && this.state.errorMessage && `Error: ${this.state.errorMessage}`}
          {suggestions.length > 0 && `${suggestions.length} suggestions available`}
        </div>

        {/* Form Integration Status */}
        {name && onFormChange && (
          <div className="form-integration-status">
            <span className="field-name">Field: {name}</span>
            <span className="integration-status">Form integrated</span>
            {this.state.hasError && (
              <span className="error-indicator">Error</span>
            )}
          </div>
        )}
      </div>
    );
  }
}

export default SearchInputContainer;
