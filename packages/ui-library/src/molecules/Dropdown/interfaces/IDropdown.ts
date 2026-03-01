/**
 * Dropdown Component Interface
 * 
 * Enterprise-grade interface for dropdown component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Dropdown variant types
 */
export type DropdownVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Dropdown position types
 */
export type DropdownPosition = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

/**
 * Dropdown trigger types
 */
export type DropdownTrigger = 'click' | 'hover' | 'context';

/**
 * Dropdown option interface
 */
export interface IDropdownOption {
  /** Option value */
  value: string | number;
  /** Option label */
  label: ReactNode;
  /** Option is disabled */
  disabled?: boolean;
  /** Option is selected */
  selected?: boolean;
  /** Option icon */
  icon?: ReactNode;
  /** Option description */
  description?: ReactNode;
  /** Option group */
  group?: string;
  /** Option custom data */
  data?: any;
}

/**
 * Dropdown group interface
 */
export interface IDropdownGroup {
  /** Group label */
  label: ReactNode;
  /** Group options */
  options: IDropdownOption[];
  /** Group is disabled */
  disabled?: boolean;
}

/**
 * Dropdown component props interface
 */
export interface IDropdownProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Dropdown options */
  options?: IDropdownOption[];
  /** Dropdown groups */
  groups?: IDropdownGroup[];
  /** Dropdown placeholder */
  placeholder?: string;
  /** Dropdown value */
  value?: string | number | (string | number)[];
  /** Dropdown default value */
  defaultValue?: string | number | (string | number)[];
  /** Dropdown variant for visual styling */
  variant?: DropdownVariant;
  /** Dropdown size for responsive design */
  size?: ComponentSize;
  /** Dropdown is disabled */
  disabled?: boolean;
  /** Dropdown is loading */
  loading?: boolean;
  /** Dropdown is read-only */
  readOnly?: boolean;
  /** Dropdown is clearable */
  clearable?: boolean;
  /** Dropdown is searchable */
  searchable?: boolean;
  /** Dropdown is multi-select */
  multi?: boolean;
  /** Dropdown trigger type */
  trigger?: DropdownTrigger;
  /** Dropdown position */
  position?: DropdownPosition;
  /** Dropdown max height */
  maxHeight?: string | number;
  /** Dropdown max width */
  maxWidth?: string | number;
  /** Dropdown show arrow */
  showArrow?: boolean;
  /** Dropdown custom trigger */
  triggerElement?: ReactNode;
  /** Dropdown empty state */
  emptyState?: ReactNode;
  /** Dropdown loading state */
  loadingState?: ReactNode;
  /** Dropdown search placeholder */
  searchPlaceholder?: string;
  /** Dropdown no results text */
  noResultsText?: string;
  /** Dropdown clear text */
  clearText?: string;
  /** Dropdown select all text */
  selectAllText?: string;
  /** Dropdown show select all */
  showSelectAll?: boolean;
  /** Dropdown close on select */
  closeOnSelect?: boolean;
  /** Dropdown close on outside click */
  closeOnOutsideClick?: boolean;
  /** Dropdown open handler */
  onOpen?: () => void;
  /** Dropdown close handler */
  onClose?: () => void;
  /** Dropdown change handler */
  onChange?: (value: string | number | (string | number)[], option: IDropdownOption | IDropdownOption[]) => void;
  /** Dropdown search handler */
  onSearch?: (searchTerm: string) => void;
  /** Dropdown clear handler */
  onClear?: () => void;
  /** Dropdown select all handler */
  onSelectAll?: () => void;
  /** Dropdown option render */
  optionRender?: (option: IDropdownOption, index: number) => ReactNode;
  /** Dropdown group render */
  groupRender?: (group: IDropdownGroup, index: number) => ReactNode;
  /** Dropdown trigger render */
  triggerRender?: (selectedOption: IDropdownOption | IDropdownOption[] | null, isOpen: boolean) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom dropdown ID */
  id?: string;
  /** Dropdown aria label for accessibility */
  ariaLabel?: string;
  /** Dropdown aria described by */
  ariaDescribedBy?: string;
  /** Dropdown aria expanded state */
  ariaExpanded?: boolean;
  /** Dropdown aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Dropdown style configuration interface
 */
export interface IDropdownStyleConfig {
  /** Dropdown variant */
  variant?: DropdownVariant;
  /** Dropdown size */
  size?: ComponentSize;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Open modifier */
  open?: boolean;
  /** Multi-select modifier */
  multi?: boolean;
  /** Searchable modifier */
  searchable?: boolean;
  /** Has value modifier */
  hasValue?: boolean;
  /** Position modifier */
  position?: DropdownPosition;
}

/**
 * Dropdown component state interface
 */
export interface IDropdownState {
  /** Whether dropdown is mounted */
  isMounted: boolean;
  /** Whether dropdown is open */
  isOpen: boolean;
  /** Whether dropdown is focused */
  isFocused: boolean;
  /** Whether dropdown is pressed */
  isPressed: boolean;
  /** Current search term */
  searchTerm: string;
  /** Filtered options */
  filteredOptions: IDropdownOption[];
  /** Selected options */
  selectedOptions: IDropdownOption[];
  /** Highlighted option index */
  highlightedIndex: number;
  /** Internal value */
  internalValue: string | number | (string | number)[];
}

export default IDropdownProps;
