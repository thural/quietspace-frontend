/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Validation Constants
 *
 * Validation rules, schemas, and validation-related constants for the authentication system.
 */

// Password validation rules
export const PASSWORD_VALIDATION = {
    minLength: 8,
    maxLength: 128,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    forbiddenPatterns: [
        'password',
        '123456',
        'qwerty',
        'admin',
        'user'
    ],
    allowedSpecialChars: '!@#$%^&*()_+-=[]{}|;:,.<>?',
    maxRepeatedChars: 2,
    minEntropy: 3.0
};

// Email validation rules
export const EMAIL_VALIDATION = {
    maxLength: 254,
    allowedDomains: [],
    blockedDomains: [
        'tempmail.com',
        '10minutemail.com',
        'guerrillamail.com'
    ],
    requireVerifiedDomain: false,
    allowPlusAliases: true,
    allowSubdomains: true
};

// Username validation rules
export const USERNAME_VALIDATION = {
    minLength: 3,
    maxLength: 30,
    allowedChars: /^[a-zA-Z0-9_-]+$/,
    forbiddenUsernames: [
        'admin',
        'administrator',
        'root',
        'system',
        'api',
        'www',
        'mail',
        'ftp',
        'support',
        'service',
        'user',
        'test',
        'demo'
    ],
    allowNumbers: true,
    allowUnderscore: true,
    allowHyphen: true,
    consecutiveSpecialChars: false
};

// Token validation rules
export const TOKEN_VALIDATION = {
    accessTokenExpiry: 3600000, // 1 hour
    refreshTokenExpiry: 2592000000, // 30 days
    resetTokenExpiry: 3600000, // 1 hour
    verificationTokenExpiry: 86400000, // 24 hours
    magicLinkExpiry: 900000, // 15 minutes
    maxTokenLength: 2048,
    algorithm: 'HS256',
    issuer: 'quiet-space-auth',
    audience: 'quiet-space-app'
};

// Session validation rules
export const SESSION_VALIDATION = {
    maxAge: 3600000, // 1 hour
    absoluteTimeout: 86400000, // 24 hours
    idleTimeout: 1800000, // 30 minutes
    maxConcurrentSessions: 3,
    secureCookie: true,
    httpOnlyCookie: true,
    sameSiteCookie: 'strict' as const,
    allowRememberMe: true,
    rememberMeDuration: 2592000000 // 30 days
};

// Rate limiting validation
export const RATE_LIMIT_VALIDATION = {
    windowMs: 900000, // 15 minutes
    maxAttempts: 10,
    blockDuration: 900000, // 15 minutes
    progressiveDelay: true,
    skipSuccessfulRequests: false,
    skipFailedRequests: false
};

// MFA validation rules
export const MFA_VALIDATION = {
    codeLength: 6,
    codeExpiry: 300000, // 5 minutes
    maxAttempts: 3,
    lockoutDuration: 900000, // 15 minutes
    backupCodesCount: 10,
    backupCodeLength: 8,
    totpWindowSize: 1,
    allowRecoveryCodes: true,
    requireDeviceVerification: false
};

// Social login validation
export const SOCIAL_VALIDATION = {
    allowedProviders: ['google', 'github', 'microsoft', 'facebook', 'twitter'],
    requireEmailVerification: true,
    allowAccountLinking: true,
    maxLinkedAccounts: 5,
    providerTimeout: 30000, // 30 seconds
    retryAttempts: 3
};

// Validation patterns
export const VALIDATION_PATTERNS = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    username: /^[a-zA-Z0-9_-]{3,30}$/,
    phone: /^\+?[\d\s\-()]+$/,
    url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/,
    uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    jwt: /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/
};

// Validation error messages
export const VALIDATION_ERRORS = {
    PASSWORD_TOO_SHORT: `Password must be at least ${PASSWORD_VALIDATION.minLength} characters long`,
    PASSWORD_TOO_LONG: `Password must not exceed ${PASSWORD_VALIDATION.maxLength} characters`,
    PASSWORD_MISSING_UPPERCASE: 'Password must contain at least one uppercase letter',
    PASSWORD_MISSING_LOWERCASE: 'Password must contain at least one lowercase letter',
    PASSWORD_MISSING_NUMBERS: 'Password must contain at least one number',
    PASSWORD_MISSING_SPECIAL: 'Password must contain at least one special character',
    PASSWORD_FORBIDDEN_PATTERN: 'Password contains forbidden pattern',
    EMAIL_INVALID: 'Please enter a valid email address',
    EMAIL_BLOCKED_DOMAIN: 'Email domain is not allowed',
    USERNAME_TOO_SHORT: `Username must be at least ${USERNAME_VALIDATION.minLength} characters long`,
    USERNAME_TOO_LONG: `Username must not exceed ${USERNAME_VALIDATION.maxLength} characters`,
    USERNAME_INVALID_CHARS: 'Username contains invalid characters',
    USERNAME_FORBIDDEN: 'Username is not allowed',
    TOKEN_INVALID_FORMAT: 'Invalid token format',
    TOKEN_EXPIRED: 'Token has expired',
    SESSION_EXPIRED: 'Session has expired',
    MFA_CODE_INVALID: 'Invalid verification code',
    MFA_CODE_EXPIRED: 'Verification code has expired',
    RATE_LIMIT_EXCEEDED: 'Too many attempts. Please try again later'
};
