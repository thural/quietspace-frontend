/**
 * API Endpoints Configuration
 *
 * Project-specific API endpoints extracted from core-network module.
 * Provides centralized endpoint management for different environments.
 */

export interface ApiEndpoints {
  development: {
    baseUrl: string;
    wsUrl: string;
  };
  staging: {
    baseUrl: string;
    wsUrl: string;
  };
  production: {
    baseUrl: string;
    wsUrl: string;
  };
}

export const QUIET_SPACE_API_ENDPOINTS: ApiEndpoints = {
  development: {
    baseUrl: 'http://localhost:3001',
    wsUrl: 'ws://localhost:3001/ws'
  },
  staging: {
    baseUrl: 'https://api-staging.quietspace.com',
    wsUrl: 'wss://api-staging.quietspace.com/ws'
  },
  production: {
    baseUrl: 'https://api.quietspace.com',
    wsUrl: 'wss://api.quietspace.com/ws'
  }
};

export function getApiEndpoints(environment: 'development' | 'staging' | 'production' = 'development'): ApiEndpoints[typeof environment] {
  return QUIET_SPACE_API_ENDPOINTS[environment];
}
