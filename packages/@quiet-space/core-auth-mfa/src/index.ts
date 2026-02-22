/**
 * Core Authentication MFA Module
 *
 * Provides multi-factor authentication services and orchestration.
 * This module can be loaded on-demand when MFA functionality is needed.
 * 
 * Bundle exports:
 * - Full module: Import everything (legacy compatibility)
 * - orchestrator: MFA orchestration only (~0.8kB)
 * - totp: TOTP services only (~0.6kB)
 * - sms: SMS services only (~0.4kB)
 * - lazy: Lazy loading utilities (~1.2kB)
 */

// Re-export individual bundles for selective imports
export * from './orchestrator';
export * from './totp';
export * from './sms';
export * from './lazy';

// Module information
export const AUTH_MFA_VERSION = '1.0.0';
export const AUTH_MFA_INFO = {
    name: 'Core Authentication MFA Module',
    version: '1.0.0',
    description: 'Multi-factor authentication services and orchestration',
    features: [
        'MFA orchestration',
        'Multiple MFA methods',
        'Device enrollment',
        'Challenge verification',
        'Recovery options',
        'Bundle splitting for optimized loading',
        'Lazy loading capabilities'
    ],
    bundles: [
        {
            name: 'orchestrator',
            description: 'MFA orchestration and coordination',
            size: '~0.8kB',
            import: '@quiet-space/core-auth-mfa/orchestrator'
        },
        {
            name: 'totp',
            description: 'Time-based OTP services',
            size: '~0.6kB',
            import: '@quiet-space/core-auth-mfa/totp'
        },
        {
            name: 'sms',
            description: 'SMS verification services',
            size: '~0.4kB',
            import: '@quiet-space/core-auth-mfa/sms'
        },
        {
            name: 'lazy',
            description: 'Lazy loading utilities',
            size: '~1.2kB',
            import: '@quiet-space/core-auth-mfa/lazy'
        }
    ]
};
