/**
 * Authentication System Black Box Index
 *
 * Provides clean public API for the authentication system following Black Box pattern.
 * Only interfaces, factory functions, and essential utilities are exported.
 * Implementation details and internal modules are properly hidden.
 */

// Public API - Clean interface for consumers
export {
    AuthModuleFactory
} from './AuthModule';

// Utility functions - Enhanced workflow API
export {
    createCompleteAuthService,
    getAuthCoreCapabilities,
    getAuthManagementCapabilities,
    getAllAuthCapabilities,
    performAuthWithToken,
    performValidateAndRefresh,
    performManageUser,
    performManageProviders,
    performCompleteAuthentication,
    getServiceHealthStatus
} from './utils/authWorkflows';

// Utility functions - Clean API
export {
    validateAuthConfig,
    sanitizeAuthData,
    extractAuthError,
    formatAuthResult,
    isAuthResult,
    isAuthError,
    isAuthToken,
    isAuthSession,
    isTokenExpired,
    isSessionExpired,
    getTokenTimeToExpiry,
    getSessionTimeToExpiry,
    formatToken,
    createMockAuthResult,
    createMockAuthUser,
    createMockAuthToken,
    createMockAuthSession
} from './utils';

// Constants and enums - Clean API
export {
    AuthProviderType,
    AuthEventType,
    AuthErrorType,
    AuthStatus,
    DEFAULT_AUTH_CONFIG,
    AUTH_CONSTANTS,
    AuthLogLevel
} from './constants';

// Module information
export const AUTH_MODULE_VERSION = '1.0.0';
export const AUTH_MODULE_INFO = {
    name: 'Enterprise Authentication Module',
    version: '2.0.0',
    description: 'SOLID-compliant authentication with enterprise patterns',
    architecture: 'SOLID principles with interface segregation',
    newFeatures: [
        'SOLID principles compliance',
        'Interface segregation',
        'Service responsibility separation',
        'Enhanced validation',
        'Provider management'
    ]
};

// NEW: MFA services (refactored from MFAService)
export {
    UnifiedMFAOrchestrator
} from './mfa';

// MFA Factory functions
export {
    createDefaultMFAOrchestrator,
    createCustomMFAOrchestrator,
    createTestMFAOrchestrator
} from './mfa';

// MFA Types - Export for UI library integration
export type {
    MFAMethod,
    MFAEnrollment,
    MFAVerification,
    MFAChallenge,
    MFAEnrollmentStatus,
    MFAVerificationStatus,
    MFAChallengeStatus,
    DeviceInfo,
    EnrollmentMetadata,
    MFAConfig
} from './mfa/types/mfa.types';

// NEW: React hooks for authentication - REMOVED (moved to main-app)
// React hooks are now in packages/main-app/src/core/hooks/authentication/
export {
    AuthRateLimiter,
    RateLimiter,
    InMemoryRateLimitStorage,
    DefaultRateLimitConfigs
} from './security/AuthRateLimiting';
export type {
    IRateLimitConfig,
    IRateLimitEntry,
    IRateLimitResult,
    IRateLimitStorage
} from './security/AuthRateLimiting';

// NEW: SOLID architecture services
export {
    AuthOrchestrator
} from './enterprise/AuthOrchestrator';
export {
    ProviderManager
} from './enterprise/ProviderManager';
export {
    AuthValidator
} from './enterprise/AuthValidator';

// Submodule exports for other auth packages
export * from './providers';
export * from './security';
export * from './services';


export type {
    IAuthRepository,
    IAuthValidator,
    IAuthLogger,
    IAuthMetrics,
    IAuthSecurityService,
    IAuthConfig,
    IAuthPlugin
} from './interfaces/authInterfaces';

export type {
    IAuthenticator
} from './interfaces/IAuthenticator';

export type {
    IUserManager
} from './interfaces/IUserManager';

export type {
    ITokenManager
} from './interfaces/ITokenManager';

export type {
    IProviderManager
} from './interfaces/IProviderManager';

export type {
    SecurityContext,
    ValidationResult
} from './interfaces/IAuthValidator';

export type {
    TokenInfo
} from './interfaces/ITokenManager';

// Domain types - Clean API
export type {
    AuthResult,
    AuthUser,
    AuthCredentials,
    AuthToken,
    AuthSession,
    AuthEvent
} from './types/auth.domain.types';

// Module information
export { EnvironmentAuthConfig, createEnvironmentAuthConfig } from './config/EnvironmentAuthConfig';

// Plugin functions - Clean API
export {
    createAuthPlugin,
    registerAuthPlugin,
    getAuthPlugin
} from './factory';

// Token Refresh Manager - Enterprise token management
export {
    EnterpriseTokenRefreshManager,
    createTokenRefreshManager,
    createAdvancedTokenRefreshManager,
    legacyTokenRefreshUtils
} from './services/TokenRefreshManager';

export type {
    TokenRefreshOptions,
    TokenRefreshMetrics
} from './services/TokenRefreshManager';
