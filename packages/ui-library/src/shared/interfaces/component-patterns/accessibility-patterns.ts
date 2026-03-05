/**
 * Accessibility Pattern Interfaces
 * 
 * Reusable interfaces for common accessibility patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * ARIA configuration for any component
 */
export interface IAriaConfig {
  /** ARIA label for accessibility */
  ariaLabel?: string;
  
  /** ARIA labelledby reference */
  ariaLabelledby?: string;
  
  /** ARIA describedby reference */
  ariaDescribedby?: string;
  
  /** ARIA role */
  role?: string;
  
  /** ARIA expanded state */
  ariaExpanded?: boolean;
  
  /** ARIA pressed state */
  ariaPressed?: boolean;
  
  /** ARIA selected state */
  ariaSelected?: boolean;
  
  /** ARIA disabled state */
  ariaDisabled?: boolean;
  
  /** ARIA required state */
  ariaRequired?: boolean;
  
  /** ARIA invalid state */
  ariaInvalid?: boolean;
  
  /** ARIA hidden state */
  ariaHidden?: boolean;
  
  /** ARIA live region */
  ariaLive?: 'off' | 'polite' | 'assertive' | 'rude';
  
  /** ARIA atomic */
  ariaAtomic?: boolean;
  
  /** ARIA relevant */
  ariaRelevant?: 'additions' | 'removals' | 'text' | 'all' | 'additions text';
  
  /** ARIA busy state */
  ariaBusy?: boolean;
  
  /** ARIA current state */
  ariaCurrent?: boolean | 'page' | 'step' | 'location' | 'date' | 'time';
  
  /** ARIA controls */
  ariaControls?: string;
  
  /** ARIA owns */
  ariaOwns?: string;
  
  /** ARIA activedescendant */
  ariaActivedescendant?: string;
  
  /** ARIA autocomplete */
  ariaAutocomplete?: 'none' | 'inline' | 'list' | 'both';
  
  /** ARIA multiselectable */
  ariaMultiselectable?: boolean;
  
  /** ARIA orientation */
  ariaOrientation?: 'horizontal' | 'vertical';
  
  /** ARIA flowto */
  ariaFlowto?: string;
  
  /** ARIA haspopup */
  ariaHaspopup?: boolean | 'false' | 'true' | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
}

/**
 * Keyboard navigation configuration
 */
export interface IKeyboardNavigationConfig {
  /** Whether keyboard navigation is enabled */
  enabled?: boolean;
  
  /** Tab index */
  tabIndex?: number;
  
  /** Whether component is focusable */
  focusable?: boolean;
  
  /** Key bindings */
  keyBindings?: Array<{
    key: string;
    action: () => void;
    description?: string;
  }>;
  
  /** Focus management */
  focusManagement?: {
    /** Whether to trap focus */
    trapFocus?: boolean;
    
    /** Whether to restore focus on unmount */
    restoreFocus?: boolean;
    
    /** Initial focus element selector */
    initialFocus?: string;
    
    /** Final focus element selector */
    finalFocus?: string;
  };
  
  /** Callback when element receives focus */
  onFocus?: (event: FocusEvent) => void;
  
  /** Callback when element loses focus */
  onBlur?: (event: FocusEvent) => void;
  
  /** Callback when key is pressed */
  onKeyDown?: (event: KeyboardEvent) => void;
  
  /** Callback when key is released */
  onKeyUp?: (event: KeyboardEvent) => void;
}

/**
 * Screen reader configuration
 */
export interface IScreenReaderConfig {
  /** Whether screen reader announcements are enabled */
  enabled?: boolean;
  
  /** Screen reader announcements */
  announcements?: Array<{
    message: string;
    priority?: 'polite' | 'assertive';
    trigger?: string;
  }>;
  
  /** Custom screen reader text */
  screenReaderText?: {
    /** Text for loading state */
    loading?: string;
    
    /** Text for error state */
    error?: string;
    
    /** Text for success state */
    success?: string;
    
    /** Text for required field */
    required?: string;
    
    /** Text for optional field */
    optional?: string;
    
    /** Text for invalid field */
    invalid?: string;
    
    /** Text for valid field */
    valid?: string;
    
    /** Text for expanded state */
    expanded?: string;
    
    /** Text for collapsed state */
    collapsed?: string;
    
    /** Text for selected state */
    selected?: string;
    
    /** Text for unselected state */
    unselected?: string;
  };
}

/**
 * Accessibility configuration for any component
 */
export interface IAccessibilityConfig extends IAriaConfig, IKeyboardNavigationConfig, IScreenReaderConfig {
  /** Whether accessibility features are enabled */
  enabled?: boolean;
  
  /** Accessibility mode */
  mode?: 'standard' | 'high-contrast' | 'large-text' | 'reduced-motion';
  
  /** Whether to reduce motion */
  reduceMotion?: boolean;
  
  /** Whether to use high contrast */
  highContrast?: boolean;
  
  /** Whether to use large text */
  largeText?: boolean;
  
  /** Custom accessibility attributes */
  attributes?: Record<string, string>;
  
  /** Accessibility testing configuration */
  testing?: {
    /** Whether to enable accessibility testing */
    enabled?: boolean;
    
    /** Accessibility rules to test */
    rules?: string[];
    
    /** Callback when accessibility test fails */
    onTestFail?: (error: string) => void;
  };
}
