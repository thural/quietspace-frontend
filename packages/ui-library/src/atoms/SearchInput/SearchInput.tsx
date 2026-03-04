/**
 * Search Input Component - Pure UI Component
 * 
 * Pure search input component that renders UI without internal state management.
 * All business logic is handled by SearchInputContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ChangeEvent, KeyboardEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createSearchInputContainerStyles,
  createSearchInputFieldStyles,
  createSuggestionsDropdownStyles,
  createSuggestionItemStyles,
  createLoadingContainerStyles,
  createLoadingTextStyles,
  createErrorMessageStyles,
  createNoResultsMessageStyles,
  createSuggestionItemContainerStyles,
  createSuggestionIconStyles,
  createSuggestionContentStyles,
  createSuggestionTextStyles,
  createSuggestionMetadataStyles,
  createInputContainerStyles,
  createClearButtonStyles
} from './styles/SearchInput.styles';

/**
 * Search Suggestion interface
 */
export interface ISearchSuggestion {
  id: string;
  text: string;
  type: 'page' | 'user' | 'content' | 'tag';
  url?: string;
  metadata?: any;
}

/**
 * Search Input component props interface
 */
export interface ISearchInputProps {
  placeholder?: string;
  disabled?: boolean;
  debounceMs?: number;
  minQueryLength?: number;
  maxSuggestions?: number;
  onSearch?: (query: string) => Promise<ISearchSuggestion[]>;
  onSuggestionClick?: (suggestion: ISearchSuggestion) => void;
  onQueryChange?: (query: string) => void;
  className?: string;
  testId?: string;
  showSuggestions?: boolean;
  autoFocus?: boolean;
  clearOnSelect?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Current query from container */
  query?: string;
  /** Suggestions from container */
  suggestions?: ISearchSuggestion[];
  /** Loading state from container */
  isLoading?: boolean;
  /** Error message from container */
  errorMessage?: string | null;
  /** Dropdown open state from container */
  isDropdownOpen?: boolean;
  /** Selected index from container */
  selectedIndex?: number;
  /** Show suggestions state from container */
  showSuggestionsState?: boolean;
  /** Query change handler from container */
  onQueryChangeHandler?: (query: string) => void;
  /** Suggestion click handler from container */
  onSuggestionClickHandler?: (suggestion: ISearchSuggestion) => void;
  /** Clear handler from container */
  onClearHandler?: () => void;
  /** Key down handler from container */
  onKeyDownHandler?: (event: KeyboardEvent<HTMLInputElement>) => void;
  /** Focus handler from container */
  onFocusHandler?: () => void;
  /** Blur handler from container */
  onBlurHandler?: () => void;
}

/**
 * Pure SearchInput Component
 * 
 * Renders search input UI without internal state management.
 * All business logic is handled by SearchInputContainer.
 */
class SearchInput extends PureComponent<ISearchInputProps> {

  static defaultProps: Partial<ISearchInputProps> = {
    placeholder: 'Search...',
    disabled: false,
    debounceMs: 300,
    minQueryLength: 2,
    maxSuggestions: 10,
    showSuggestions: true,
    autoFocus: false,
    clearOnSelect: true,
    mounted: false,
    query: '',
    suggestions: [],
    isLoading: false,
    errorMessage: null,
    isDropdownOpen: false,
    selectedIndex: -1,
    showSuggestionsState: false,
  };

  /**
   * Handle input change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onQueryChangeHandler } = this.props;

    if (onQueryChangeHandler) {
      onQueryChangeHandler(event.target.value);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    const { onKeyDownHandler } = this.props;

    if (onKeyDownHandler) {
      onKeyDownHandler(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { onFocusHandler } = this.props;

    if (onFocusHandler) {
      onFocusHandler();
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onBlurHandler } = this.props;

    if (onBlurHandler) {
      onBlurHandler();
    }
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: ISearchSuggestion): void => {
    const { onSuggestionClickHandler } = this.props;

    if (onSuggestionClickHandler) {
      onSuggestionClickHandler(suggestion);
    }
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { onClearHandler } = this.props;

    if (onClearHandler) {
      onClearHandler();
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

    return icons[type] || '📄';
  };

  /**
   * Render suggestions dropdown
   */
  private renderSuggestions = (): ReactNode => {
    const { theme, suggestions, selectedIndex, testId } = this.props;

    if (!theme) {
      throw new Error('SearchInput component requires a theme prop');
    }

    if (!suggestions || suggestions.length === 0) {
      return null;
    }

    return (
      <div className={createSuggestionsDropdownStyles(theme)} data-testid={`${testId}-suggestions`}>
        {suggestions.map((suggestion, index) => (
          <div
            key={suggestion.id}
            className={cx(
              createSuggestionItemStyles(theme, index === selectedIndex)
            )}
            onClick={() => this.handleSuggestionClick(suggestion)}
            role="option"
            aria-selected={index === selectedIndex}
          >
            <div className={createSuggestionItemContainerStyles(theme)}>
              <div className={createSuggestionIconStyles(theme)}>
                {this.getSuggestionIcon(suggestion.type)}
              </div>
              <div className={createSuggestionContentStyles(theme)}>
                <div className={createSuggestionTextStyles(theme)}>
                  {suggestion.text}
                </div>
                {suggestion.metadata && (
                  <div className={createSuggestionMetadataStyles(theme)}>
                    {typeof suggestion.metadata === 'string'
                      ? suggestion.metadata
                      : JSON.stringify(suggestion.metadata)
                    }
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme, testId } = this.props;

    if (!theme) {
      throw new Error('SearchInput component requires a theme prop');
    }

    return (
      <div className={createLoadingContainerStyles(theme)} data-testid={`${testId}-loading`}>
        <div className="loading-spinner">⟳</div>
        <span className={createLoadingTextStyles(theme)}>
          Searching...
        </span>
      </div>
    );
  };

  /**
   * Render error message
   */
  private renderError = (): ReactNode => {
    const { theme, errorMessage, testId } = this.props;

    if (!theme) {
      throw new Error('SearchInput component requires a theme prop');
    }

    if (!errorMessage) {
      return null;
    }

    return (
      <div className={createErrorMessageStyles(theme)} data-testid={`${testId}-error`}>
        {errorMessage}
      </div>
    );
  };

  /**
   * Render no results message
   */
  private renderNoResults = (): ReactNode => {
    const { theme, query, testId } = this.props;

    if (!theme) {
      throw new Error('SearchInput component requires a theme prop');
    }

    if (!query || query.length < 2) {
      return null;
    }

    return (
      <div className={createNoResultsMessageStyles(theme)} data-testid={`${testId}-no-results`}>
        No results found for "{query}"
      </div>
    );
  };

  /**
   * Render clear button
   */
  private renderClearButton = (): ReactNode => {
    const { theme, query, disabled, testId } = this.props;

    if (!theme) {
      throw new Error('SearchInput component requires a theme prop');
    }

    if (!query || disabled) {
      return null;
    }

    return (
      <button
        className={createClearButtonStyles(theme)}
        onClick={this.handleClear}
        disabled={disabled}
        data-testid={`${testId}-clear`}
        type="button"
        aria-label="Clear search"
      >
        ✕
      </button>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      placeholder = 'Search...',
      disabled = false,
      debounceMs = 300,
      minQueryLength = 2,
      maxSuggestions = 10,
      onSearch,
      onSuggestionClick,
      onQueryChange,
      className,
      testId,
      showSuggestions = true,
      autoFocus = false,
      clearOnSelect = true,
      theme,
      mounted,
      query = '',
      suggestions = [],
      isLoading = false,
      errorMessage = null,
      isDropdownOpen = false,
      selectedIndex = -1,
      showSuggestionsState = false,
      onQueryChangeHandler,
      onSuggestionClickHandler,
      onClearHandler,
      onKeyDownHandler,
      onFocusHandler,
      onBlurHandler,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('search-input-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('SearchInput component requires a theme prop');
    }

    return (
      <div
        className={cx(
          'search-input',
          {
            'search-input--disabled': disabled,
            'search-input--loading': isLoading,
            'search-input--has-value': query.length > 0,
            'search-input--dropdown-open': isDropdownOpen
          },
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        <div className={createSearchInputContainerStyles(theme)}>
          <div className={createInputContainerStyles(theme)}>
            <input
              type="text"
              className={createSearchInputFieldStyles(theme)}
              placeholder={placeholder}
              value={query}
              disabled={disabled}
              autoFocus={autoFocus}
              onChange={this.handleChange}
              onKeyDown={this.handleKeyDown}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
              role="combobox"
              aria-expanded={isDropdownOpen}
              aria-haspopup="listbox"
              aria-autocomplete="list"
            />
            {this.renderClearButton()}
          </div>

          {/* Suggestions Dropdown */}
          {showSuggestions && isDropdownOpen && showSuggestionsState && (
            <div className="suggestions-dropdown">
              {isLoading && this.renderLoading()}
              {errorMessage && this.renderError()}
              {!isLoading && !errorMessage && suggestions.length === 0 && this.renderNoResults()}
              {!isLoading && !errorMessage && suggestions.length > 0 && this.renderSuggestions()}
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default SearchInput;
