/**
 * State Pattern Interfaces
 * 
 * Reusable interfaces for common state patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * Common state types
 */
export type ComponentState = 'idle' | 'loading' | 'success' | 'error' | 'disabled' | 'active' | 'inactive';

/**
 * Loading configuration for any component
 */
export interface ILoadingConfig {
  /** Whether component is in loading state */
  isLoading?: boolean;
  
  /** Loading text/message */
  loadingText?: string;
  
  /** Loading indicator type */
  loadingIndicator?: 'spinner' | 'dots' | 'pulse' | 'skeleton' | 'custom';
  
  /** Whether to show overlay during loading */
  showOverlay?: boolean;
  
  /** Whether to disable interactions during loading */
  disableInteractions?: boolean;
  
  /** Loading timeout in milliseconds */
  timeout?: number;
  
  /** Callback when loading starts */
  onLoadingStart?: () => void;
  
  /** Callback when loading ends */
  onLoadingEnd?: () => void;
}

/**
 * Validation configuration for any component
 */
export interface IValidationConfig {
  /** Whether validation is enabled */
  enabled?: boolean;
  
  /** Whether field is required */
  required?: boolean;
  
  /** Validation rules */
  rules?: Array<{
    name: string;
    validator: (value: any) => boolean;
    message: string;
  }>;
  
  /** Custom validator function */
  validator?: (value: any) => boolean | string;
  
  /** Whether to validate on change */
  validateOnChange?: boolean;
  
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  
  /** Whether to show validation errors */
  showErrors?: boolean;
  
  /** Error message */
  errorMessage?: string;
  
  /** Callback when validation passes */
  onValidationSuccess?: () => void;
  
  /** Callback when validation fails */
  onValidationError?: (error: string) => void;
}

/**
 * State configuration for any component
 */
export interface IStateConfig {
  /** Current state of component */
  state?: ComponentState;
  
  /** Whether component is active */
  active?: boolean;
  
  /** Whether component is disabled */
  disabled?: boolean;
  
  /** Whether component is readonly */
  readonly?: boolean;
  
  /** Whether component is visible */
  visible?: boolean;
  
  /** Error state */
  error?: string | null;
  
  /** Success message */
  success?: string | null;
  
  /** Warning message */
  warning?: string | null;
  
  /** Info message */
  info?: string | null;
  
  /** Callback when state changes */
  onStateChange?: (state: ComponentState) => void;
}

/**
 * Async state configuration for any component
 */
export interface IAsyncStateConfig extends IStateConfig, ILoadingConfig {
  /** Whether to retry on error */
  retryOnError?: boolean;
  
  /** Maximum retry attempts */
  maxRetries?: number;
  
  /** Retry delay in milliseconds */
  retryDelay?: number;
  
  /** Whether to cache results */
  cache?: boolean;
  
  /** Cache timeout in milliseconds */
  cacheTimeout?: number;
  
  /** Callback when async operation succeeds */
  onSuccess?: (result: any) => void;
  
  /** Callback when async operation fails */
  onError?: (error: Error) => void;
  
  /** Callback when async operation is retried */
  onRetry?: (attempt: number) => void;
}

/**
 * Toggle state configuration for any component
 */
export interface IToggleStateConfig extends IStateConfig {
  /** Whether toggle is on */
  isOn?: boolean;
  
  /** Default state */
  defaultState?: boolean;
  
  /** Whether to toggle on click */
  toggleOnClick?: boolean;
  
  /** Callback when toggle changes */
  onToggleChange?: (isOn: boolean) => void;
  
  /** Callback when toggle turns on */
  onToggleOn?: () => void;
  
  /** Callback when toggle turns off */
  onToggleOff?: () => void;
}

/**
 * Selection state configuration for any component
 */
export interface ISelectionStateConfig extends IStateConfig {
  /** Whether item is selected */
  selected?: boolean;
  
  /** Whether multiple selection is allowed */
  multiSelect?: boolean;
  
  /** Selected value(s) */
  value?: any | any[];
  
  /** Default selected value(s) */
  defaultValue?: any | any[];
  
  /** Available options */
  options?: Array<{
    value: any;
    label: string;
    disabled?: boolean;
  }>;
  
  /** Callback when selection changes */
  onSelectionChange?: (value: any | any[]) => void;
  
  /** Callback when item is selected */
  onSelect?: (value: any) => void;
  
  /** Callback when item is deselected */
  onDeselect?: (value: any) => void;
  
  /** Callback when all items are selected */
  onSelectAll?: () => void;
  
  /** Callback when all items are deselected */
  onDeselectAll?: () => void;
}
