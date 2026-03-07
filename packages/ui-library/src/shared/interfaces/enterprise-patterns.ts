/**
 * Enterprise Component Patterns - Optimized & Decoupled
 * 
 * Extracted and optimized enterprise features with proper separation:
 * - Standard Features: Available to all components without complexity
 * - Enterprise-Exclusive: Optional advanced features for enterprise use cases
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// ────────────────────────────────────────────────────────────────────────────────
// 📊 STANDARD ANALYTICS (Available to all components)
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Basic analytics data interface for standard components
 */
export interface IAnalyticsData {
    timestamp: Date;
    action?: string;
    componentType?: string;
}

/**
 * Standard analytics configuration (non-enterprise)
 * Available to all components without complexity
 */
export interface IAnalyticsConfig<T = IAnalyticsData> {
    /** Basic analytics handler for tracking user interactions */
    onAnalytics?: (action: string, data: T) => void;
}

// ────────────────────────────────────────────────────────────────────────────────
// 🔧 STANDARD FORM INTEGRATION (Available to form components)
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Standard form integration configuration
 * Available to all form components without enterprise complexity
 */
export interface IFormIntegrationConfig<T = any> {
    /** Form integration handler for form state management */
    onFormChange?: (name: string, value: T) => void;
    
    /** Field name for form integration */
    name?: string;
}

// ────────────────────────────────────────────────────────────────────────────────
// 🏢 ENTERPRISE-EXCLUSIVE FEATURES
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Enterprise analytics data with detailed tracking
 * Only for enterprise applications that need advanced analytics
 */
export interface IEnterpriseAnalyticsData extends IAnalyticsData {
    sessionId?: string;
    userId?: string;
    context?: Record<string, any>;
    metadata?: Record<string, any>;
}

/**
 * Enterprise analytics configuration with advanced tracking
 * Only for enterprise applications requiring detailed analytics
 */
export interface IEnterpriseAnalyticsConfig<T = IEnterpriseAnalyticsData> {
    /** Advanced analytics handler with enterprise features */
    onAnalytics?: (action: string, data: T) => void;
    
    /** Analytics provider configuration */
    provider?: 'google-analytics' | 'mixpanel' | 'segment' | 'custom';
    
    /** Analytics batching configuration */
    batchConfig?: {
        enabled: boolean;
        batchSize: number;
        flushInterval: number;
    };
    
    /** Analytics filtering */
    filter?: {
        excludeActions?: string[];
        includeActions?: string[];
    };
}

/**
 * Enterprise form integration with advanced features
 * Only for enterprise applications requiring advanced form management
 */
export interface IEnterpriseFormIntegrationConfig<T = any> extends IFormIntegrationConfig<T> {
    /** Advanced form state management */
    formState?: {
        dirty?: boolean;
        touched?: boolean;
        submitting?: boolean;
        submitted?: boolean;
    };
    
    /** Form validation integration */
    onFormValidation?: (isValid: boolean, errors: Record<string, string>) => void;
    
    /** Auto-save configuration */
    autoSave?: {
        enabled: boolean;
        debounceMs: number;
        onSave?: (data: T) => void;
    };
    
    /** Form reset handling */
    onFormReset?: () => void;
    
    /** Form submission handling */
    onFormSubmit?: (data: Record<string, any>) => void;
}

/**
 * Enterprise validation with advanced features
 * Only for enterprise applications requiring complex validation
 */
export interface IEnterpriseValidationConfig<T = any> {
    /** Advanced validation handler with enterprise features */
    onValidation?: (value: T) => IValidationResult;
    
    /** Validation rules engine */
    validationEngine?: {
        async?: boolean;
        serverSide?: boolean;
        caching?: boolean;
    };
    
    /** Validation dependencies */
    dependencies?: Array<{
        field: string;
        condition: (value: any, dependentValue: any) => boolean;
    }>;
    
    /** Validation timing */
    timing?: {
        debounceMs?: number;
        throttleMs?: number;
        validateOnChange?: boolean;
        validateOnBlur?: boolean;
        validateOnSubmit?: boolean;
    };
}

/**
 * Enterprise focus management with advanced features
 * Only for enterprise applications requiring complex focus management
 */
export interface IEnterpriseFocusManagementConfig {
    /** Enable advanced focus management */
    enableFocusManagement?: boolean;
    
    /** Focus trap configuration */
    focusTrap?: {
        enabled: boolean;
        restoreFocus?: boolean;
        escapeKey?: boolean;
    };
    
    /** Focus navigation */
    navigation?: {
        arrowKeys?: boolean;
        tabNavigation?: boolean;
        homeEndKeys?: boolean;
    };
    
    /** Focus announcements for screen readers */
    announcements?: {
        enabled: boolean;
        message?: string;
        polite?: boolean;
    };
}

/**
 * Enterprise state management with advanced features
 * Only for enterprise applications requiring complex state management
 */
export interface IEnterpriseStateConfig<T = any> {
    /** Advanced state change handler */
    onStateChange?: (state: string, value: T, context?: any) => void;
    
    /** State machine configuration */
    stateMachine?: {
        states: string[];
        transitions: Array<{
            from: string;
            to: string;
            event?: string;
            guard?: (context: any) => boolean;
        }>;
    };
    
    /** State persistence */
    persistence?: {
        enabled: boolean;
        key?: string;
        storage?: 'localStorage' | 'sessionStorage' | 'memory';
    };
}

/**
 * Enterprise public API with advanced features
 * Only for enterprise applications requiring external control
 */
export interface IEnterprisePublicAPI<T = any> {
    /** Get current component state */
    getState(): any;
    
    /** Get current focus state */
    getFocusState(): boolean;
    
    /** Get current validation state */
    getValidationState(): IValidationResult;
    
    /** Focus component */
    focus(): void;
    
    /** Blur component */
    blur(): void;
    
    /** Get component value */
    getValue(): T;
    
    /** Set component value */
    setValue(value: T): void;
    
    /** Reset component */
    reset(): void;
    
    /** Get accessibility label */
    getAccessibilityLabel(): string;
    
    // Enterprise-exclusive advanced methods
    /** Get component metadata */
    getMetadata(): Record<string, any>;
    
    /** Set component configuration */
    setConfig(config: Record<string, any>): void;
    
    /** Destroy component */
    destroy(): void;
    
    /** Subscribe to component events */
    subscribe(event: string, handler: Function): () => void;
    
    /** Unsubscribe from component events */
    unsubscribe(event: string, handler: Function): void;
}

// ────────────────────────────────────────────────────────────────────────────────
// 📊 COMPONENT-SPECIFIC ANALYTICS DATA (Standard + Enterprise)
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Button analytics data (standard)
 */
export interface IButtonAnalyticsData extends IAnalyticsData {
    buttonVariant?: string;
    buttonSize?: string;
    loading?: boolean;
}

/**
 * Enterprise button analytics data (advanced)
 */
export interface IEnterpriseButtonAnalyticsData extends IButtonAnalyticsData, IEnterpriseAnalyticsData {
    clickPosition?: { x: number; y: number };
    clickContext?: string;
    campaignId?: string;
}

/**
 * Input analytics data (standard)
 */
export interface IInputAnalyticsData extends IAnalyticsData {
    inputType?: string;
    inputLength?: number;
    isValid?: boolean;
    hasError?: boolean;
}

/**
 * Enterprise input analytics data (advanced)
 */
export interface IEnterpriseInputAnalyticsData extends IInputAnalyticsData, IEnterpriseAnalyticsData {
    inputMethod?: 'keyboard' | 'paste' | 'autocomplete' | 'voice';
    completionTime?: number;
    corrections?: number;
}

/**
 * Avatar analytics data (standard)
 */
export interface IAvatarAnalyticsData extends IAnalyticsData {
    avatarSize?: string;
    hasImage?: boolean;
    clickable?: boolean;
}

/**
 * Enterprise avatar analytics data (advanced)
 */
export interface IEnterpriseAvatarAnalyticsData extends IAvatarAnalyticsData, IEnterpriseAnalyticsData {
    imageLoadTime?: number;
    fallbackUsed?: boolean;
    accessibilityFeatures?: string[];
}

/**
 * Card analytics data (standard)
 */
export interface ICardAnalyticsData extends IAnalyticsData {
    cardVariant?: string;
    hasImage?: boolean;
    clickable?: boolean;
}

/**
 * Enterprise card analytics data (advanced)
 */
export interface IEnterpriseCardAnalyticsData extends ICardAnalyticsData, IEnterpriseAnalyticsData {
    viewDuration?: number;
    scrollDepth?: number;
    interactions?: string[];
}

/**
 * Modal analytics data (standard)
 */
export interface IModalAnalyticsData extends IAnalyticsData {
    modalSize?: string;
    hasBackdrop?: boolean;
    closeReason?: string;
}

/**
 * Enterprise modal analytics data (advanced)
 */
export interface IEnterpriseModalAnalyticsData extends IModalAnalyticsData, IEnterpriseAnalyticsData {
    openDuration?: number;
    userJourney?: string[];
    abandonmentReason?: string;
}

/**
 * CheckBox analytics data (standard)
 */
export interface ICheckBoxAnalyticsData extends IAnalyticsData {
    checked: boolean;
    value?: string;
}

/**
 * Enterprise CheckBox analytics data (advanced)
 */
export interface IEnterpriseCheckBoxAnalyticsData extends ICheckBoxAnalyticsData, IEnterpriseAnalyticsData {
    checkMethod?: 'click' | 'keyboard' | 'touch';
    groupContext?: string;
    indeterminateState?: boolean;
}

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 VALIDATION RESULT INTERFACE
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Validation result interface
 */
export interface IValidationResult {
    isValid: boolean;
    hasError?: boolean;
    error?: string;
    warnings?: string[];
    metadata?: Record<string, any>;
}

// ────────────────────────────────────────────────────────────────────────────────
// 🏢 ENTERPRISE COMBINED CONFIGURATION
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Standard enterprise configuration (basic enterprise features)
 * For most enterprise applications that need standard enterprise capabilities
 */
export interface IEnterpriseConfig<T = any, AnalyticsData = IAnalyticsData> extends
    IAnalyticsConfig<AnalyticsData>,
    IFormIntegrationConfig<T> {
    // Inherits ALL standard enterprise functionality
    // Analytics: onAnalytics(action, data)
    // Form Integration: onFormChange(name, value), name
}

/**
 * Advanced enterprise configuration (full enterprise features)
 * For enterprise applications requiring advanced capabilities
 */
export interface IAdvancedEnterpriseConfig<T = any, AnalyticsData = IEnterpriseAnalyticsData> extends
    IEnterpriseAnalyticsConfig<AnalyticsData>,
    IEnterpriseFormIntegrationConfig<T>,
    IEnterpriseValidationConfig<T>,
    IEnterpriseFocusManagementConfig,
    IEnterpriseStateConfig<T> {
    // Inherits ALL advanced enterprise functionality
    // Advanced Analytics: provider, batching, filtering
    // Advanced Form: state, validation, auto-save, submission
    // Advanced Validation: engine, dependencies, timing
    // Advanced Focus: trap, navigation, announcements
    // Advanced State: state machine, persistence
}

// ────────────────────────────────────────────────────────────────────────────────
// 🔧 ENTERPRISE COMPONENT ENHANCEMENT INTERFACE
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Enterprise component enhancement interface
 * For components that want to add enterprise capabilities
 */
export interface IEnterpriseComponentEnhancement<T = any> {
    /** Enterprise configuration level */
    enterpriseLevel?: 'standard' | 'advanced';
    
    /** Standard enterprise configuration */
    enterprise?: IEnterpriseConfig<T>;
    
    /** Advanced enterprise configuration */
    advancedEnterprise?: IAdvancedEnterpriseConfig<T>;
    
    /** Public API methods */
    publicAPI?: IPublicAPI<T> | IEnterprisePublicAPI<T>;
    
    /** Component analytics data type */
    analyticsDataType?: 'standard' | 'enterprise';
}

// ────────────────────────────────────────────────────────────────────────────────
// 📦 STANDARD PUBLIC API (Available to all components)
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Standard public API methods (available to all components)
 */
export interface IPublicAPI<T = any> {
    /** Get current component state */
    getState(): any;
    
    /** Get current focus state */
    getFocusState(): boolean;
    
    /** Get current validation state */
    getValidationState(): IValidationResult;
    
    /** Focus component */
    focus(): void;
    
    /** Blur component */
    blur(): void;
    
    /** Get component value */
    getValue(): T;
    
    /** Set component value */
    setValue(value: T): void;
    
    /** Reset component */
    reset(): void;
    
    /** Get accessibility label */
    getAccessibilityLabel(): string;
}
