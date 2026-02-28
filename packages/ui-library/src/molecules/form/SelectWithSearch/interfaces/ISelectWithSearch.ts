import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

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
 * Select option type
 */
export type SelectOptionType = 'single' | 'multiple' | 'grouped';

/**
 * Select search event types
 */
export type SelectSearchEventType = 'open' | 'close' | 'select' | 'deselect' | 'search' | 'clear' | 'focus' | 'blur';

/**
 * Select search event data
 */
export interface ISelectSearchEvent {
  type: SelectSearchEventType;
  value?: string | number | string[] | number[];
  option?: ISelectOption;
  options?: ISelectOption[];
  searchTerm?: string;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Select search configuration
 */
export interface ISelectSearchConfig {
  /** Whether to enable search functionality */
  searchable?: boolean;
  /** Search debounce time in milliseconds */
  searchDebounceTime?: number;
  /** Minimum search term length */
  minSearchLength?: number;
  /** Whether to highlight search matches */
  highlightMatches?: boolean;
}

/**
 * Select search styling configuration
 */
export interface ISelectSearchStylingConfig {
  /** Custom select size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Custom border radius */
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  /** Custom border width */
  borderWidth?: 'none' | 'thin' | 'medium' | 'thick';
  /** Custom colors for different states */
  colors?: {
    background?: string;
    text?: string;
    border?: string;
    focus?: string;
    hover?: string;
    error?: string;
    disabled?: string;
    selected?: string;
  };
}

/**
 * Select search result
 */
export interface ISelectSearchResult {
  options: ISelectOption[];
  totalCount: number;
  filteredCount: number;
  hasMore: boolean;
}

/**
 * Select search factory configuration
 */
export interface ISelectSearchFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default search configuration */
  defaultSearch?: ISelectSearchConfig;
  /** Default styling configuration */
  defaultStyling?: ISelectSearchStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
