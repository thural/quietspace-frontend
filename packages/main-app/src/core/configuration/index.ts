/**
 * Core Configuration Index
 *
 * Central exports for all project-specific configurations.
 * Provides clean access to network, auth, and theme configurations.
 */

// Explicitly re-export to avoid naming conflicts
export {
    ApiEndpoints,
    getApiEndpoints,
    type ApiEndpoints as ApiEndpointsType
} from './network';

export {
    NetworkConfig,
    QUIET_SPACE_NETWORK_CONFIG,
    createNetworkConfig,
    type NetworkConfig as NetworkConfigType
} from './network';

export {
    AuthConfig,
    QUIET_SPACE_AUTH_CONFIG,
    createAuthConfig,
    type AuthConfig as AuthConfigType
} from './auth';

export {
    MFAConfig,
    QUIET_SPACE_MFA_CONFIG,
    createMFAConfig,
    type MFAConfig as MFAConfigType
} from './auth';

export {
    RateLimitConfig,
    QUIET_SPACE_RATE_LIMIT_CONFIG,
    createRateLimitConfig,
    type RateLimitConfig as RateLimitConfigType
} from './auth';

export {
    WebSocketConfig,
    getWebSocketConfig,
    createWebSocketConfig,
    type WebSocketConfig as WebSocketConfigType
} from './network';

export {
    BrandTokens,
    QUIET_SPACE_BRAND_TOKENS,
    createBrandTokens,
    type BrandTokens as BrandTokensType
} from './theme';

export {
    TypographyTokens,
    QUIET_SPACE_TYPOGRAPHY_TOKENS,
    createTypographyTokens,
    type TypographyTokens as TypographyTokensType
} from './theme';

export {
    ThemeConfig,
    QUIET_SPACE_THEME_CONFIG,
    createThemeConfig,
    THEME_VARIANTS
} from './theme';

// Export existing configuration types and constants with aliases
export {
    WebSocketConfig as ExistingWebSocketConfig,
    AuthConfig as ExistingAuthConfig,
    ThemeConfig as ExistingThemeConfig,
    NetworkConfig as ExistingNetworkConfig,
    type CoreConfig as ExistingCoreConfig
} from './config';

export {
    CORE_CONSTANTS,
    CORE_ENVIRONMENT_VARIABLES,
    CORE_ERROR_CODES,
    CORE_ERROR_MESSAGES,
    CORE_EVENTS,
    CORE_FEATURE_FLAGS,
    CORE_PERFORMANCE_METRICS,
    CORE_SERVICE_NAMES,
    CORE_STATUS,
    CORE_VALIDATION_RULES,
    DEFAULT_CORE_CONFIG,
    HEALTH_CHECK_STATUS,
    SERVICE_PRIORITY
} from './constants';

export * from './shared';
