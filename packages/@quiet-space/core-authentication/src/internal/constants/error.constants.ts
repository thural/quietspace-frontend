/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Error Constants
 *
 * Error messages, codes, and error handling constants for the authentication system.
 */

// Error messages
export const ERROR_MESSAGES = {
    INVALID_CREDENTIALS: 'Invalid email or password',
    TOKEN_EXPIRED: 'Your session has expired. Please log in again.',
    TOKEN_INVALID: 'Invalid authentication token',
    ACCOUNT_LOCKED: 'Your account has been locked. Please try again later.',
    ACCOUNT_NOT_VERIFIED: 'Please verify your email address before logging in.',
    PASSWORD_TOO_WEAK: 'Password does not meet security requirements',
    PASSWORD_MISMATCH: 'Passwords do not match',
    EMAIL_ALREADY_EXISTS: 'An account with this email already exists',
    INVALID_EMAIL: 'Please enter a valid email address',
    INVALID_TOKEN: 'Invalid or expired token',
    SESSION_EXPIRED: 'Your session has expired',
    RATE_LIMIT_EXCEEDED: 'Too many attempts. Please try again later.',
    PROVIDER_NOT_SUPPORTED: 'Authentication provider not supported',
    SOCIAL_LOGIN_FAILED: 'Social login failed. Please try again.',
    MFA_REQUIRED: 'Multi-factor authentication is required',
    MFA_INVALID_CODE: 'Invalid verification code',
    MFA_CODE_EXPIRED: 'Verification code has expired',
    BIOMETRIC_FAILED: 'Biometric authentication failed',
    SSO_ERROR: 'Single sign-on error occurred',
    LDAP_ERROR: 'LDAP authentication error',
    NETWORK_ERROR: 'Network error occurred. Please check your connection.',
    SERVER_ERROR: 'Server error occurred. Please try again later.',
    UNKNOWN_ERROR: 'An unknown error occurred. Please try again.'
};

// Error codes
export const ERROR_CODES = {
    INVALID_CREDENTIALS: 'AUTH_001',
    TOKEN_EXPIRED: 'AUTH_002',
    TOKEN_INVALID: 'AUTH_003',
    ACCOUNT_LOCKED: 'AUTH_004',
    ACCOUNT_NOT_VERIFIED: 'AUTH_005',
    PASSWORD_TOO_WEAK: 'AUTH_006',
    PASSWORD_MISMATCH: 'AUTH_007',
    EMAIL_ALREADY_EXISTS: 'AUTH_008',
    INVALID_EMAIL: 'AUTH_009',
    INVALID_TOKEN: 'AUTH_010',
    SESSION_EXPIRED: 'AUTH_011',
    RATE_LIMIT_EXCEEDED: 'AUTH_012',
    PROVIDER_NOT_SUPPORTED: 'AUTH_013',
    SOCIAL_LOGIN_FAILED: 'AUTH_014',
    MFA_REQUIRED: 'AUTH_015',
    MFA_INVALID_CODE: 'AUTH_016',
    MFA_CODE_EXPIRED: 'AUTH_017',
    BIOMETRIC_FAILED: 'AUTH_018',
    SSO_ERROR: 'AUTH_019',
    LDAP_ERROR: 'AUTH_020',
    NETWORK_ERROR: 'AUTH_021',
    SERVER_ERROR: 'AUTH_022',
    UNKNOWN_ERROR: 'AUTH_999'
};

// Error categories
export const ERROR_CATEGORIES = {
    AUTHENTICATION: 'authentication',
    AUTHORIZATION: 'authorization',
    VALIDATION: 'validation',
    SESSION: 'session',
    TOKEN: 'token',
    PROVIDER: 'provider',
    SECURITY: 'security',
    NETWORK: 'network',
    SYSTEM: 'system'
};

// HTTP status codes for authentication errors
export const AUTH_HTTP_STATUS_CODES = {
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503
};

// Error severity levels
export const ERROR_SEVERITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    CRITICAL: 'critical'
};

// Error handling configuration
export const ERROR_HANDLING_CONFIG = {
    maxRetries: 3,
    retryDelay: 1000,
    enableLogging: true,
    enableMetrics: true,
    enableAlerts: false,
    alertThreshold: 10
};
