/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Configuration Constants
 *
 * Default configuration values and settings for the authentication system.
 */

import { AuthProviderType } from '../types/auth.domain.types';

// Default authentication configuration
export const DEFAULT_AUTH_CONFIG = {
    provider: AuthProviderType.JWT,
    tokenRefreshInterval: 300000, // 5 minutes
    sessionTimeout: 3600000, // 1 hour
    maxLoginAttempts: 5,
    lockoutDuration: 900000, // 15 minutes
    enableTwoFactorAuth: false,
    passwordMinLength: 8,
    passwordRequireUppercase: true,
    passwordRequireLowercase: true,
    passwordRequireNumbers: true,
    passwordRequireSpecialChars: true,
    enableSessionManagement: true,
    enableRateLimiting: true,
    rateLimitWindow: 900000, // 15 minutes
    rateLimitMaxAttempts: 10,
    enableAuditLogging: true,
    enableSecurityMonitoring: true,
    suspiciousActivityThreshold: 5,
    enableTokenRefresh: true,
    tokenRefreshBuffer: 60000, // 1 minute before expiry
    enableLogoutOnTokenExpiry: true,
    enableConcurrentSessionLimit: false,
    maxConcurrentSessions: 3,
    enableRememberMe: true,
    rememberMeDuration: 2592000000, // 30 days
    enablePasswordReset: true,
    passwordResetTokenExpiry: 3600000, // 1 hour
    enableAccountVerification: true,
    verificationTokenExpiry: 86400000, // 24 hours
    enableSocialLogin: true,
    socialProviders: ['google', 'github', 'microsoft'],
    enableGuestAccess: false,
    guestSessionDuration: 1800000, // 30 minutes
    enableApiKeys: false,
    apiKeyExpiry: 2592000000, // 30 days
    enableWebAuthn: false,
    enableBiometricAuth: false,
    enableSso: false,
    ssoProviders: [],
    enableLdap: false,
    ldapConfig: null,
    enableCustomAuth: false,
    customAuthEndpoints: [],
    securityHeaders: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'X-XSS-Protection': '1; mode=block',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
    },
    corsConfig: {
        origin: ['http://localhost:3000'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization']
    }
};

// Rate limiting configuration
export const RATE_LIMIT_CONFIG = {
    windowMs: 900000, // 15 minutes
    max: 10, // limit each IP to 10 requests per windowMs
    message: 'Too many requests, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
};

// Session configuration
export const SESSION_CONFIG = {
    cookieName: 'auth_session',
    storageKey: 'auth_session',
    rememberMeCookieName: 'auth_remember',
    maxAge: 3600000, // 1 hour
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'strict' as const,
};

// Token configuration
export const TOKEN_CONFIG = {
    prefix: 'Bearer ',
    header: 'Authorization',
    refreshHeader: 'X-Refresh-Token',
    accessTokenExpiry: 3600000, // 1 hour
    refreshTokenExpiry: 2592000000, // 30 days
    issuer: 'quiet-space-auth',
    audience: 'quiet-space-app',
};
