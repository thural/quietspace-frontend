/**
 * Authentication Configuration
 *
 * Project-specific authentication settings extracted from core-authentication module.
 * Provides centralized authentication configuration for QuietSpace application.
 */

export interface AuthConfig {
  tokenRefreshInterval: number;
  sessionTimeout: number;
  maxLoginAttempts: number;
  lockoutDuration: number;
  enableTwoFactorAuth: boolean;
  passwordMinLength: number;
  passwordRequireUppercase: boolean;
  passwordRequireLowercase: boolean;
  passwordRequireNumbers: boolean;
  passwordRequireSpecialChars: boolean;
  enableSessionManagement: boolean;
  enableRateLimiting: boolean;
  rateLimitWindow: number;
  rateLimitMaxAttempts: number;
  enableAuditLogging: boolean;
  enableSecurityMonitoring: boolean;
  suspiciousActivityThreshold: number;
  enableTokenRefresh: boolean;
  tokenRefreshBuffer: number;
  enableLogoutOnTokenExpiry: boolean;
  enableConcurrentSessionLimit: boolean;
  maxConcurrentSessions: number;
  enableRememberMe: boolean;
  rememberMeDuration: number;
  enablePasswordReset: boolean;
  passwordResetTokenExpiry: number;
  enableAccountVerification: boolean;
  verificationTokenExpiry: number;
  enableSocialLogin: boolean;
  socialProviders: string[];
  enableGuestAccess: boolean;
  guestSessionDuration: number;
  enableApiKeys: boolean;
  apiKeyExpiry: number;
  enableWebAuthn: boolean;
  enableBiometricAuth: boolean;
}

export const QUIET_SPACE_AUTH_CONFIG: AuthConfig = {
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
  enableBiometricAuth: false
};

export function createAuthConfig(overrides?: Partial<AuthConfig>): AuthConfig {
  return {
    ...QUIET_SPACE_AUTH_CONFIG,
    ...overrides
  };
}
