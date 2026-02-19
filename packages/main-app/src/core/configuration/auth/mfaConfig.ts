/**
 * MFA Configuration
 *
 * Project-specific Multi-Factor Authentication settings extracted from core-authentication module.
 * Provides centralized MFA configuration for QuietSpace application.
 */

export interface MFAConfig {
  totp: {
    issuer: string;
    period: number;
    digits: number;
    algorithm: 'SHA1' | 'SHA256' | 'SHA512';
  };
  sms: {
    enabled: boolean;
    provider?: string;
    template?: string;
  };
  email: {
    enabled: boolean;
    template?: string;
  };
  backup: {
    enabled: boolean;
    codesCount: number;
    codeLength: number;
    expiryHours: number;
  };
  securityKeys: {
    enabled: boolean;
    timeout: number;
    requireUserVerification: boolean;
  };
}

export const QUIET_SPACE_MFA_CONFIG: MFAConfig = {
  totp: {
    issuer: 'QuietSpace',
    period: 30,
    digits: 6,
    algorithm: 'SHA1'
  },
  sms: {
    enabled: true,
    template: 'Your verification code is: {code}'
  },
  email: {
    enabled: true,
    template: 'Your verification code is: {code}'
  },
  backup: {
    enabled: true,
    codesCount: 10,
    codeLength: 8,
    expiryHours: 24
  },
  securityKeys: {
    enabled: true,
    timeout: 60000, // 1 minute
    requireUserVerification: true
  }
};

export function createMFAConfig(overrides?: Partial<MFAConfig>): MFAConfig {
  return {
    ...QUIET_SPACE_MFA_CONFIG,
    ...overrides
  };
}
