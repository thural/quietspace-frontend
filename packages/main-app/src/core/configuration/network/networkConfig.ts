/**
 * Network Configuration
 *
 * Project-specific network settings extracted from core-network module.
 * Provides centralized network configuration for different environments.
 */

export interface NetworkConfig {
  timeout: number;
  retryConfig: {
    maxAttempts: number;
    delay: number;
  };
  headers: {
    'Content-Type': string;
    'Accept': string;
    'User-Agent': string;
  };
}

export const QUIET_SPACE_NETWORK_CONFIG: NetworkConfig = {
  timeout: 30000,
  retryConfig: {
    maxAttempts: 3,
    delay: 1000
  },
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'QuietSpace-Frontend/1.0.0'
  }
};

export function createNetworkConfig(overrides?: Partial<NetworkConfig>): NetworkConfig {
  return {
    ...QUIET_SPACE_NETWORK_CONFIG,
    ...overrides
  };
}
