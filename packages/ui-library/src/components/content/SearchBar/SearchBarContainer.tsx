/**
 * SearchBar Container Component
 * 
 * Enterprise container component that manages search bar state and business logic.
 * Handles search functionality, voice recognition, and user interactions while keeping the
 * SearchBar component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import SearchBar, { ISearchBarProps } from './SearchBar';

/**
 * SearchBar Container Props Interface
 */
export interface ISearchBarContainerProps extends Omit<ISearchBarProps, 'mounted' | 'isFocused' | 'internalValue' | 'isListening' | 'onInputRef'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Search query handler */
  onSearchQuery?: (query: string) => Promise<void>;
  /** Voice recognition start handler */
  onStartVoiceRecognition?: () => Promise<void>;
  /** Voice recognition stop handler */
  onStopVoiceRecognition?: () => Promise<void>;
  /** Search suggestions handler */
  onGetSuggestions?: (query: string) => Promise<string[]>;
  /** Debounce delay in milliseconds */
  debounceDelay?: number;
}

/**
 * SearchBar Container State Interface
 */
export interface ISearchBarContainerState {
  mounted: boolean;
  isFocused: boolean;
  internalValue: string;
  isListening: boolean;
  isSearching: boolean;
  suggestions: string[];
  showSuggestions: boolean;
  error: Error | null;
}

/**
 * SearchBar Container Component
 * 
 * Enterprise container component that manages all search bar business logic
 * including search functionality, voice recognition, and user interactions.
 */
export class SearchBarContainer extends PureComponent<ISearchBarContainerProps, ISearchBarContainerState> {

  static defaultProps: Partial<ISearchBarContainerProps> = {
    placeholder: 'Search...',
    value: '',
    showClear: true,
    showIcon: true,
    showMicrophone: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    debounceDelay: 300,
    testId: 'search-bar-container',
    className: '',
  };

  private inputRef: RefObject<HTMLInputElement | null>;
  private debounceTimer: NodeJS.Timeout | null = null;

  constructor(props: ISearchBarContainerProps) {
    super(props);

    this.inputRef = React.createRef<HTMLInputElement>();

    this.state = {
      mounted: false,
      isFocused: false,
      internalValue: props.value || '',
      isListening: false,
      isSearching: false,
      suggestions: [],
      showSuggestions: false,
      error: null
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
   * @param {ISearchBarContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: ISearchBarContainerProps): void {
    const { value } = this.props;
    const { value: prevValue } = prevProps;

    if (value !== prevValue) {
      this.setState({ internalValue: value || '' });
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
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    // Stop voice recognition if active
    if (this.state.isListening) {
      this.stopVoiceRecognition();
    }
  };

  /**
   * Handle input change with debouncing
   */
  private handleInputChange = (value: string): void => {
    const { onChange, debounceDelay = 300 } = this.props;

    this.setState({ internalValue: value });

    // Clear existing timer
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    // Set new timer for debounced search
    this.debounceTimer = setTimeout(() => {
      this.performSearch(value);
    }, debounceDelay);

    // Notify parent of immediate change
    if (onChange) {
      onChange(value);
    }
  };

  /**
   * Perform search
   */
  private performSearch = async (query: string): Promise<void> => {
    const { onSearchQuery, onGetSuggestions } = this.props;
    const { isSearching } = this.state;

    if (!query.trim() || isSearching) {
      return;
    }

    this.setState({ isSearching: true, error: null });

    try {
      // Execute search if handler provided
      if (onSearchQuery) {
        await onSearchQuery(query.trim());
      }

      // Get suggestions if handler provided
      if (onGetSuggestions) {
        const suggestions = await onGetSuggestions(query.trim());
        this.setState({ suggestions, showSuggestions: suggestions.length > 0 });
      }

      this.setState({ isSearching: false });
    } catch (error) {
      this.setState({
        isSearching: false,
        error: error as Error
      });
    }
  };

  /**
   * Handle search submission
   */
  private handleSearch = (value: string): void => {
    const { onSearch } = this.props;

    // Clear debounce timer
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    // Hide suggestions
    this.setState({ showSuggestions: false });

    // Perform immediate search
    this.performSearch(value);

    // Notify parent
    if (onSearch) {
      onSearch(value.trim());
    }
  };

  /**
   * Handle clear action
   */
  private handleClear = (): void => {
    const { onClear } = this.props;

    // Clear debounce timer
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    this.setState({
      internalValue: '',
      suggestions: [],
      showSuggestions: false,
      error: null
    });

    // Notify parent
    if (onClear) {
      onClear();
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { suggestions } = this.state;

    this.setState({
      isFocused: true,
      showSuggestions: suggestions.length > 0 && this.state.internalValue.trim().length > 0
    });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => {
      this.setState({ isFocused: false, showSuggestions: false });
    }, 200);
  };

  /**
   * Handle microphone click
   */
  private handleMicrophone = async (): Promise<void> => {
    const { isListening } = this.state;

    if (isListening) {
      await this.stopVoiceRecognition();
    } else {
      await this.startVoiceRecognition();
    }
  };

  /**
   * Start voice recognition
   */
  private startVoiceRecognition = async (): Promise<void> => {
    const { onStartVoiceRecognition } = this.props;

    try {
      this.setState({ isListening: true, error: null });

      if (onStartVoiceRecognition) {
        await onStartVoiceRecognition();
      }

      // Simulate voice recognition (in real implementation, this would use Web Speech API)
      setTimeout(() => {
        const simulatedText = "voice search result";
        this.setState({
          internalValue: simulatedText,
          isListening: false
        });
        this.performSearch(simulatedText);
      }, 3000);

    } catch (error) {
      this.setState({
        isListening: false,
        error: error as Error
      });
    }
  };

  /**
   * Stop voice recognition
   */
  private stopVoiceRecognition = async (): Promise<void> => {
    const { onStopVoiceRecognition } = this.props;

    try {
      this.setState({ isListening: false });

      if (onStopVoiceRecognition) {
        await onStopVoiceRecognition();
      }

    } catch (error) {
      this.setState({ error: error as Error });
    }
  };

  /**
   * Handle suggestion click
   */
  private handleSuggestionClick = (suggestion: string): void => {
    this.setState({
      internalValue: suggestion,
      showSuggestions: false
    });
    this.handleSearch(suggestion);
  };

  /**
   * Set input ref callback
   */
  private handleInputRef = (ref: HTMLInputElement | null): void => {
    this.inputRef.current = ref;
  };

  /**
   * Focus input
   */
  public focus = (): void => {
    if (this.inputRef.current) {
      this.inputRef.current.focus();
    }
  };

  /**
   * Blur input
   */
  public blur = (): void => {
    if (this.inputRef.current) {
      this.inputRef.current.blur();
    }
  };

  /**
   * Get current search value
   */
  public getValue = (): string => {
    return this.state.internalValue;
  };

  /**
   * Set search value
   */
  public setValue = (value: string): void => {
    this.setState({ internalValue: value });
  };

  /**
   * Get current loading state
   */
  public isLoading = (): boolean => {
    return this.state.isSearching;
  };

  /**
   * Get current error state
   */
  public getError = (): Error | null => {
    return this.state.error;
  };

  /**
   * Render SearchBar container
   */
  override render(): ReactNode {
    const { theme, testId, className, onSearchQuery, onStartVoiceRecognition, onStopVoiceRecognition, onGetSuggestions, ...searchBarProps } = this.props;
    const { mounted, isFocused, internalValue, isListening } = this.state;

    if (!theme) {
      throw new Error('SearchBarContainer component requires a theme prop');
    }

    return (
      <div className="search-bar-container">
        <SearchBar
          {...searchBarProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          isFocused={isFocused}
          internalValue={internalValue}
          isListening={isListening}
          onInputRef={this.handleInputRef}
          onChange={this.handleInputChange}
          onSearch={this.handleSearch}
          onClear={this.handleClear}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onMicrophone={this.handleMicrophone}
        />

        {/* Suggestions Dropdown */}
        {this.state.showSuggestions && this.state.suggestions.length > 0 && (
          <div className="search-suggestions">
            {this.state.suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => this.handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}

        {/* Error Display */}
        {this.state.error && (
          <div className="search-error">
            {this.state.error.message}
          </div>
        )}
      </div>
    );
  }
}

export default SearchBarContainer;
