/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Contract-based API Client Factory
 * 
 * Creates API clients using dependency inversion contracts.
 * Replaces direct dependencies with contract abstractions.
 */

import { IErrorHandler } from '@quiet-space/core-contracts';
import { Container } from '@quiet-space/core-dependency-injection';

import { ApiClient } from '../api/ApiClient';
import { DEFAULT_API_CONFIG } from '../constants';
import type { IApiClient, IApiClientConfig } from '../interfaces';

/**
 * Configuration for contract-based API client creation
 */
export interface ContractBasedApiClientConfig {
  /** Base configuration for API client */
  config?: Partial<IApiClientConfig>;
  /** DI container instance */
  container?: Container;
  /** Error handler instance */
  errorHandler?: IErrorHandler;
}

/**
 * Creates an API client with contract-based dependencies
 * @param config - Configuration for API client creation
 * @returns API client instance
 */
export function createContractBasedApiClient(config: ContractBasedApiClientConfig = {}): IApiClient {
  // Create API client configuration
  const apiConfig = {
    ...DEFAULT_API_CONFIG,
    ...config.config
  };

  return new ApiClient(apiConfig);
}

/**
 * Creates an API client from DI container
 * @param container - DI container instance
 * @returns API client instance
 */
export function createApiClientFromDI(container: Container): IApiClient {
  return createContractBasedApiClient({ container });
}

/**
 * Creates a REST client with contract-based dependencies
 * @param config - Configuration for REST client creation
 * @returns REST client instance
 */
export function createContractBasedRestClient(config: ContractBasedApiClientConfig = {}): IApiClient {
  // For now, use the same API client implementation
  // In a full implementation, this would create a RestClient instance
  return createContractBasedApiClient(config);
}

/**
 * Creates a REST client from DI container
 * @param container - DI container instance
 * @returns REST client instance
 */
export function createRestClientFromDI(container: Container): IApiClient {
  return createContractBasedRestClient({ container });
}

/**
 * Creates a fallback error handler when DI is not available
 * @returns Basic error handler implementation
 * @deprecated This function is kept for future use but currently unused
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// @ts-ignore: Function kept for future use
export function createFallbackErrorHandler(): IErrorHandler {
  const fallbackHandler: IErrorHandler = {
    classify: (error: Error) => {
      // Basic classification logic
      if (error.message.includes('timeout') || error.message.includes('TIMEOUT')) {
        return {
          severity: 'medium',
          category: 'timeout',
          recoverable: true,
          recoveryActions: ['Retry the request'],
          errorCode: 'TIMEOUT_ERROR'
        };
      }

      if (error.message.includes('401') || error.message.includes('unauthorized')) {
        return {
          severity: 'high',
          category: 'authentication',
          recoverable: false,
          recoveryActions: ['Re-authenticate user'],
          errorCode: 'AUTH_ERROR'
        };
      }

      if (error.message.includes('429') || error.message.includes('rate limit')) {
        return {
          severity: 'medium',
          category: 'network',
          recoverable: true,
          recoveryActions: ['Wait and retry'],
          errorCode: 'RATE_LIMIT_ERROR'
        };
      }

      // Default classification
      return {
        severity: 'medium',
        category: 'network',
        recoverable: true,
        recoveryActions: ['Retry the request'],
        errorCode: 'NETWORK_ERROR'
      };
    },

    createError: (options) => {
      const error = new Error(options.message);
      error.name = options.type;
      if (options.cause) {
        (error as any).cause = options.cause;
      }
      return error;
    },

    getRecoveryActions: (error: Error) => {
      const classification = fallbackHandler.classify(error);
      return classification.recoveryActions.map(action => ({
        id: action,
        description: action,
        type: 'retry' as const,
        automatic: false
      }));
    },

    handleError: async (error: Error, context?: Record<string, any>) => {
      const classification = fallbackHandler.classify(error);
      console.error('Network error handled:', {
        error: error.message,
        classification,
        context
      });
    },

    registerHandler: (_errorType: string, _handler: (error: Error) => Promise<void>) => {
      console.warn(`Custom handler registration not supported in fallback error handler`);
    },

    configure: (_config) => {
      console.warn('Configuration not supported in fallback error handler');
    }
  };

  return fallbackHandler;
}
