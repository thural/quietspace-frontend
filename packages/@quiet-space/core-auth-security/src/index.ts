/**
 * Core Authentication Security Module
 *
 * Provides authentication security features including rate limiting and monitoring.
 * This module can be loaded on-demand when security features are needed.
 * 
 * Bundle exports:
 * - Full module: Import everything (legacy compatibility)
 * - rate-limiter: Rate limiting services only (~0.6kB)
 * - encryption: Encryption services only (~0.4kB)
 * - audit: Audit logging services only (~0.2kB)
 */

// Re-export individual bundles for selective imports
export * from './rate-limiter';
export * from './encryption';
export * from './audit';

// Module information
export const AUTH_SECURITY_VERSION = '1.0.0';
export const AUTH_SECURITY_INFO = {
    name: 'Core Authentication Security Module',
    version: '1.0.0',
    description: 'Authentication security features including rate limiting and monitoring',
    features: [
        'Rate limiting and throttling',
        'Encryption and decryption services',
        'Audit logging and compliance reporting',
        'Security monitoring and alerting',
        'Bundle splitting for optimized loading'
    ],
    bundles: [
        {
            name: 'rate-limiter',
            description: 'Rate limiting services',
            size: '~0.6kB',
            import: '@quiet-space/core-auth-security/rate-limiter'
        },
        {
            name: 'encryption',
            description: 'Encryption and decryption services',
            size: '~0.4kB',
            import: '@quiet-space/core-auth-security/encryption'
        },
        {
            name: 'audit',
            description: 'Audit logging services',
            size: '~0.2kB',
            import: '@quiet-space/core-auth-security/audit'
        }
    ]
};
