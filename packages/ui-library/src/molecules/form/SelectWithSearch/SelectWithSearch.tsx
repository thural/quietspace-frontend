import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';

/**
 * Select option interface
 */
export interface ISelectOption {
  /** Option value */
  value: string | number;
  /** Option label */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
  /** Option group name */
  group?: string;
  /** Custom option data */
  data?: any;
}

/**
 * Select option group interface
 */
export interface ISelectOptionGroup {
  /** Group label */
  label: string;
  /** Group options */
  options: ISelectOption[];
  /** Whether group is disabled */
  disabled?: boolean;
}

/**
 * Interface for SelectWithSearch component props
 */
export interface ISelectWithSearchProps {
  /** Selected value(s) */
  value?: string | number | string[] | number[];
  /** Available options */
  options: ISelectOption[] | ISelectOptionGroup[];
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string | number | string[] | number[]) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Search handler */
  onSearch?: (searchTerm: string) => void;
  /** Select placeholder */
  placeholder?: string;
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Whether select is disabled */
  disabled?: boolean;
  /** Whether select is required */
  required?: boolean;
  /** Whether select is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Whether select is multiple */
  multiple?: boolean;
  /** Whether to show search */
  searchable?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Whether to show loading state */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: string;
  /** No options message */
  noOptionsMessage?: string;
  /** Maximum number of selected items for multiple select */
  maxSelected?: number;
  /** Select size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Select name */
  name?: string;
  /** Select ID */
  id?: string;
  /** Custom option renderer */
  optionRenderer?: (option: ISelectOption, isSelected: boolean, searchTerm: string) => ReactNode;
  /** Custom selected value renderer */
  valueRenderer?: (value: string | number | string[] | number[], options: ISelectOption[]) => ReactNode;
  /** Custom loading indicator */
  loadingIndicator?: ReactNode;
  /** Custom no options indicator */
  noOptionsIndicator?: ReactNode;
  /** Custom clear button */
  clearButton?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for SelectWithSearch component state
 */
export interface ISelectWithSearchState {
  isOpen: boolean;
  searchTerm: string;
  highlightedIndex: number;
  filteredOptions: ISelectOption[];
  selectedOptions: ISelectOption[];
  isSearching: boolean;
  isFocused: boolean;
  isHovered: boolean;
}

/**
 * SelectWithSearch - Select + search functionality + loading states
 * 
 * This molecule component combines a select dropdown with search functionality,
 * loading states, and comprehensive accessibility support.
 */
class SelectWithSearch extends PureComponent<ISelectWithSearchProps, ISelectWithSearchState> {
  private selectRef = React.createRef<HTMLDivElement>();
  private inputRef = React.createRef<HTMLInputElement>();
  private searchTimeout: NodeJS.Timeout | null = null;

  constructor(props: ISelectWithSearchProps) {
    super(props);

    const selectedOptions = this.getSelectedOptionsFromValue(props.value, props.options);

    this.state = {
      isOpen: false,
      searchTerm: '',
      highlightedIndex: -1,
      filteredOptions: this.filterOptions('', props.options),
      selectedOptions,
      isSearching: false,
      isFocused: false,
      isHovered: false
    };
  }

  /**
   * Get selected options from value
   */
  private getSelectedOptionsFromValue = (value: string | number | string[] | number[] | undefined, options: ISelectOption[] | ISelectOptionGroup[]): ISelectOption[] => {
    if (!value) return [];

    const flatOptions = this.flattenOptions(options);
    const values = Array.isArray(value) ? value : [value];

    return flatOptions.filter(option => values.includes(option.value));
  };

  /**
   * Flatten options array
   */
  private flattenOptions = (options: ISelectOption[] | ISelectOptionGroup[]): ISelectOption[] => {
    const flat: ISelectOption[] = [];

    options.forEach(option => {
      if ('options' in option) {
        // Option group
        flat.push(...option.options);
      } else {
        // Regular option
        flat.push(option);
      }
    });

    return flat;
  };

  /**
   * Filter options based on search term
   */
  private filterOptions = (searchTerm: string, options: ISelectOption[] | ISelectOptionGroup[]): ISelectOption[] => {
    if (!searchTerm) return this.flattenOptions(options);

    const flatOptions = this.flattenOptions(options);
    const lowerSearchTerm = searchTerm.toLowerCase();

    return flatOptions.filter(option =>
      option.label.toLowerCase().includes(lowerSearchTerm) ||
      option.value.toString().toLowerCase().includes(lowerSearchTerm)
    );
  };

  /**
   * Handle input change (search)
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { searchable = true, onSearch } = this.props;
    const searchTerm = event.target.value;

    this.setState({ searchTerm, isSearching: true });

    // Clear existing timeout
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    // Debounce search
    this.searchTimeout = setTimeout(() => {
      const filteredOptions = this.filterOptions(searchTerm, this.props.options);
      this.setState({
        filteredOptions,
        isSearching: false,
        highlightedIndex: -1
      });

      if (onSearch) {
        onSearch(searchTerm);
      }
    }, 300);
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onFocus, searchable = true } = this.props;

    this.setState({
      isFocused: true,
      isOpen: true
    });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur(event);
    }

    // Close dropdown after a short delay to allow option clicks
    setTimeout(() => {
      this.setState({ isOpen: false });
    }, 200);
  };

  /**
   * Handle dropdown toggle
   */
  private handleToggle = (): void => {
    const { disabled } = this.props;

    if (disabled) return;

    this.setState(prevState => ({
      isOpen: !prevState.isOpen,
      searchTerm: '',
      highlightedIndex: -1
    }));
  };

  /**
   * Handle option selection
   */
  private handleOptionSelect = (option: ISelectOption): void => {
    const { multiple, onChange } = this.props;

    if (option.disabled) return;

    let newSelectedOptions: ISelectOption[];
    let newValue: string | number | string[] | number[];

    if (multiple) {
      const { selectedOptions } = this.state;
      const isSelected = selectedOptions.some(opt => opt.value === option.value);

      if (isSelected) {
        // Remove from selection
        newSelectedOptions = selectedOptions.filter(opt => opt.value !== option.value);
      } else {
        // Add to selection
        newSelectedOptions = [...selectedOptions, option];
      }

      newValue = newSelectedOptions.map(opt => opt.value) as string[] | number[];
    } else {
      // Single select
      newSelectedOptions = [option];
      newValue = option.value;
    }

    this.setState({
      selectedOptions: newSelectedOptions,
      isOpen: false,
      searchTerm: '',
      highlightedIndex: -1
    });

    if (onChange) {
      onChange(newValue);
    }
  };

  /**
   * Handle clear selection
   */
  private handleClear = (event: React.MouseEvent): void => {
    event.stopPropagation();

    const { multiple, onChange } = this.props;

    this.setState({
      selectedOptions: [],
      searchTerm: '',
      highlightedIndex: -1
    });

    if (onChange) {
      onChange(multiple ? [] : '');
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    const { isOpen } = this.state;
    const { multiple } = this.props;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          this.setState({ isOpen: true });
        } else {
          this.highlightNextOption();
        }
        break;

      case 'ArrowUp':
        event.preventDefault();
        if (isOpen) {
          this.highlightPreviousOption();
        }
        break;

      case 'Enter':
        event.preventDefault();
        if (isOpen) {
          this.selectHighlightedOption();
        }
        break;

      case 'Escape':
        event.preventDefault();
        this.setState({ isOpen: false, searchTerm: '' });
        break;

      case 'Backspace':
        if (multiple && !this.state.searchTerm) {
          this.removeLastSelectedOption();
        }
        break;
    }
  };

  /**
   * Highlight next option
   */
  private highlightNextOption = (): void => {
    const { highlightedIndex, filteredOptions } = this.state;
    const nextIndex = highlightedIndex < filteredOptions.length - 1 ? highlightedIndex + 1 : 0;
    this.setState({ highlightedIndex: nextIndex });
  };

  /**
   * Highlight previous option
   */
  private highlightPreviousOption = (): void => {
    const { highlightedIndex, filteredOptions } = this.state;
    const prevIndex = highlightedIndex > 0 ? highlightedIndex - 1 : filteredOptions.length - 1;
    this.setState({ highlightedIndex: prevIndex });
  };

  /**
   * Select highlighted option
   */
  private selectHighlightedOption = (): void => {
    const { highlightedIndex, filteredOptions } = this.state;

    if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
      this.handleOptionSelect(filteredOptions[highlightedIndex]);
    }
  };

  /**
   * Remove last selected option (for multiple select with backspace)
   */
  private removeLastSelectedOption = (): void => {
    const { selectedOptions } = this.state;
    const { onChange } = this.props;

    if (selectedOptions.length > 0) {
      const newSelectedOptions = selectedOptions.slice(0, -1);
      const newValue = newSelectedOptions.map(opt => opt.value) as string[] | number[];

      this.setState({ selectedOptions: newSelectedOptions });

      if (onChange) {
        onChange(newValue || (multiple ? [] : ''));
      }
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Get the CSS styles for the select container
   */
  private getSelectStyles = (): React.CSSProperties => {
    const { theme, size = 'md', hasError, disabled } = this.props;
    const { isFocused, isHovered } = this.state;

    const sizeStyles = {
      sm: { minHeight: '2rem', fontSize: '0.875rem' },
      md: { minHeight: '2.5rem', fontSize: '1rem' },
      lg: { minHeight: '3rem', fontSize: '1.125rem' }
    };

    const styles: React.CSSProperties = {
      position: 'relative',
      width: '100%',
      minHeight: sizeStyles[size].minHeight,
      fontSize: theme ? getTypography(theme, 'fontSize.md') : sizeStyles[size].fontSize,
      border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.300')}` : '1px solid #d0d0d0',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };

    if (isFocused) {
      styles.borderColor = theme ? getColor(theme, 'primary.500') : '#2196f3';
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    } else if (isHovered) {
      styles.borderColor = theme ? getColor(theme, 'neutral.400') : '#b0b0b0';
    }

    if (hasError) {
      styles.borderColor = theme ? getColor(theme, 'error.500') : '#f44336';
      if (isFocused) {
        styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'error.200') : '#ffcdd2'}`;
      }
    }

    if (disabled) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
      styles.borderColor = theme ? getColor(theme, 'neutral.200') : '#e0e0e0';
      styles.color = theme ? getColor(theme, 'text.tertiary') : '#999999';
      styles.opacity = '0.6';
    }

    return styles;
  };

  /**
   * Get the CSS styles for the dropdown
   */
  private getDropdownStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const { isOpen } = this.state;

    return {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      zIndex: 1000,
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
      boxShadow: theme ? `0 4px 6px -1px ${getColor(theme, 'neutral.300')}` : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      maxHeight: '12rem',
      overflowY: 'auto',
      opacity: isOpen ? 1 : 0,
      visibility: isOpen ? 'visible' : 'hidden',
      transform: isOpen ? 'translateY(0)' : 'translateY(-0.5rem)',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get the CSS styles for the option
   */
  private getOptionStyles = (option: ISelectOption, index: number): React.CSSProperties => {
    const { theme } = this.props;
    const { highlightedIndex, selectedOptions } = this.state;

    const isHighlighted = index === highlightedIndex;
    const isSelected = selectedOptions.some(opt => opt.value === option.value);

    return {
      padding: theme ? `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}` : '0.5rem 0.75rem',
      backgroundColor: isSelected ? (theme ? getColor(theme, 'primary.100') : '#e3f2fd') :
        isHighlighted ? (theme ? getColor(theme, 'neutral.100') : '#f5f5f5') : 'transparent',
      color: isSelected ? (theme ? getColor(theme, 'primary.700') : '#1565c0') :
        isHighlighted ? (theme ? getColor(theme, 'text.primary') : '#1a1a1a') :
          (theme ? getColor(theme, 'text.secondary') : '#666666'),
      cursor: option.disabled ? 'not-allowed' : 'pointer',
      fontWeight: isSelected ? (theme ? getTypography(theme, 'fontWeight.semibold') : '600') : 'normal',
      opacity: option.disabled ? 0.5 : 1,
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get the accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, placeholder, required, multiple } = this.props;

    if (ariaLabel) return ariaLabel;

    let label = placeholder || 'Select field';
    if (required) label += ' (required)';
    if (multiple) label += ' (multiple selection)';

    return label;
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const {
      value,
      options,
      theme,
      className,
      placeholder = 'Select an option',
      searchPlaceholder = 'Search...',
      disabled,
      required,
      hasError,
      multiple = false,
      searchable = true,
      clearable = false,
      loading = false,
      loadingMessage = 'Loading...',
      noOptionsMessage = 'No options found',
      maxSelected,
      optionRenderer,
      valueRenderer,
      loadingIndicator,
      noOptionsIndicator,
      clearButton,
      ariaLabel,
      testId,
      size
    } = this.props;

    const {
      isOpen,
      searchTerm,
      highlightedIndex,
      filteredOptions,
      selectedOptions,
      isSearching
    } = this.state;

    const showClearButton = clearable && selectedOptions.length > 0 && !disabled;
    const showSearch = searchable && isOpen;
    const hasReachedMax = maxSelected && selectedOptions.length >= maxSelected;

    return (
      >
      {/* Selected values display */ }
      < div style = {{
      display: 'flex',
        alignItems: 'center',
          flex: 1,
            minHeight: '1.5rem',
              padding: '0 0.5rem'
    }
  }>
    {
      valueRenderer?(
        valueRenderer(value, selectedOptions)
          ) : (
  <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.25rem',
    alignItems: 'center'
  }}>
    {selectedOptions.length === 0 ? (
      <span style={{
        color: theme ? getColor(theme, 'text.tertiary') : '#999999',
        < div
          ref={this.selectRef}
        style={this.getSelectStyles()}
        className={className}
        onClick={this.handleToggle}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        data-testid={testId || 'select-with-search'}
      >
        {/* Selected values display */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flex: 1,
          minHeight: '1.5rem',
          padding: '0 0.5rem'
        }}>
          {valueRenderer ? (
            valueRenderer(value, selectedOptions)
          ) : (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.25rem',
              alignItems: 'center'
            }}>
              {selectedOptions.length === 0 ? (
                <span style={{
                  color: theme ? getColor(theme, 'text.tertiary') : '#999999',
                  fontStyle: 'italic'
                }}>
                  {placeholder}
                </span>
              ) : (
                selectedOptions.map((option, index) => (
                  <span
                    key={option.value}
                    style={{
                      backgroundColor: theme ? getColor(theme, 'primary.100') : '#e3f2fd',
                      color: theme ? getColor(theme, 'primary.700') : '#1565c0',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.875rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    {option.label}
                    {multiple && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          this.handleOptionSelect(option);
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'inherit',
                          cursor: 'pointer',
                          padding: 0,
                          fontSize: '1rem',
                          lineHeight: 1
                        }}
                      >
                        ×
                      </button>
                    )}
                  </span>
                ))
              )}
            </div>
          )}
        </div>

        {/* Clear button */}
        {showClearButton && (
          <button
            type="button"
            onClick={this.handleClear}
            style={{
              background: 'none',
              border: 'none',
              color: theme ? getColor(theme, 'text.tertiary') : '#999999',
              cursor: 'pointer',
              padding: '0.25rem',
              fontSize: '1rem',
              lineHeight: 1
            }}
          >
            {clearButton || '×'}
          </button>
        )}

        {/* Dropdown arrow */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            marginLeft: '0.5rem',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s ease-in-out'
          }}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
        
        {/* Dropdown */}
    {isOpen && (
      <div style={this.getDropdownStyles()}>
        {/* Search input */}
        {showSearch && (
          <input
            ref={this.inputRef}
            type="text"
            value={searchTerm}
            onChange={this.handleInputChange}
            onFocus={this.handleInputFocus}
            onBlur={this.handleInputBlur}
            onKeyDown={this.handleKeyDown}
            placeholder={searchPlaceholder}
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem',
              border: 'none',
              borderBottom: theme ? `1px solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
              outline: 'none',
              fontSize: '0.875rem'
            }}
          />
        )}

        {/* Options */}
        <div>
          {loading || isSearching ? (
            <div style={{
              padding: '1rem',
              textAlign: 'center',
              color: theme ? getColor(theme, 'text.secondary') : '#666666'
            }}>
              {loadingIndicator || (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '1rem',
                    height: '1rem',
                    border: '2px solid currentColor',
                    borderTop: '2px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  {loadingMessage}
                </div>
              )}
            </div>
          ) : filteredOptions.length === 0 ? (
            <div style={{
              padding: '1rem',
              textAlign: 'center',
              color: theme ? getColor(theme, 'text.secondary') : '#666666',
              fontStyle: 'italic'
            }}>
              {noOptionsIndicator || noOptionsMessage}
            </div>
          ) : (
            filteredOptions.map((option, index) => (
              <div
                key={option.value}
                style={this.getOptionStyles(option, index)}
                onClick={() => this.handleOptionSelect(option)}
                onMouseEnter={() => this.setState({ highlightedIndex: index })}
                role="option"
                aria-selected={selectedOptions.some(opt => opt.value === option.value)}
                aria-disabled={option.disabled}
              >
                {optionRenderer ?
                  optionRenderer(option, selectedOptions.some(opt => opt.value === option.value), searchTerm) :
                  option.label
                }
              </div>
            ))
          )}
        </div>
      </div>
    )}
  </FormFieldGroup>
);
  }
}

export default SelectWithSearch;
