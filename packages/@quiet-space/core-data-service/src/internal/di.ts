/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Data Service Module - DI Container Integration
 *
 * Provides DI container integration for accessing Data Service through dependency injection.
 * Follows Black Box pattern by hiding implementation details.
 */

import { TYPES } from '@quiet-space/core-dependency-injection';

import type { IBaseDataService, IDataServiceFactoryOptions } from './interfaces';
import type { Container } from '@quiet-space/core-dependency-injection';

/**
 * Creates a data service using dependency injection container.
 *
 * @param container - DI container instance
 * @param options - Optional data service configuration
 * @returns Data service from DI container
 */
export function createDataServiceFromDI(
  container: Container,
  _options?: IDataServiceFactoryOptions
): IBaseDataService {
  // Try to get from DI container first
  try {
    // Use AUTH_DATA_SERVICE token as it's the closest match
    return container.getByToken<IBaseDataService>(TYPES.AUTH_DATA_SERVICE);
  } catch {
    // Fallback: throw error with guidance
    throw new Error(
      'Data Service not found in DI container. ' +
      'Please register a concrete data service implementation or use the factory functions directly.'
    );
  }
}

/**
 * Creates a default data service using dependency injection container.
 *
 * @param container - DI container instance
 * @returns Default data service from DI container
 */
export function createDefaultDataServiceFromDI(
  container: Container
): IBaseDataService {
  // Try to get from DI container first
  try {
    return container.getByToken<IBaseDataService>(TYPES.AUTH_DATA_SERVICE);
  } catch {
    // Fallback: throw error with guidance
    throw new Error(
      'Data Service not found in DI container. ' +
      'Please register a concrete data service implementation or use the factory functions directly.'
    );
  }
}

/**
 * Creates a data service with cache using dependency injection container.
 *
 * @param container - DI container instance
 * @param options - Optional data service configuration
 * @returns Data service with cache from DI container
 */
export function createDataServiceWithCacheFromDI(
  container: Container,
  _options?: IDataServiceFactoryOptions
): IBaseDataService {
  // Try to get from DI container first
  try {
    return container.getByToken<IBaseDataService>(TYPES.AUTH_DATA_SERVICE);
  } catch {
    // Fallback: throw error with guidance
    throw new Error(
      'Data Service not found in DI container. ' +
      'Please register a concrete data service implementation or use the factory functions directly.'
    );
  }
}

/**
 * Registers a data service in the DI container
 * 
 * @param _container - DI container instance (unused as registration is not implemented)
 * @param _dataService - Data service instance to register (unused as registration is not implemented)
 */
export function registerDataServiceInDI(
  _container: Container,
  _dataService: IBaseDataService
): void {
  // This would require the container to have registration methods
  // For now, consumers should register their data services manually
  console.warn('Data Service DI registration not implemented. Please register manually.');
  // Note: Both parameters are unused as registration is not implemented
}

/**
 * Data Service DI utilities
 */
export const DataServiceDI = {
  createFromDI: createDataServiceFromDI,
  createDefaultFromDI: createDefaultDataServiceFromDI,
  createWithCacheFromDI: createDataServiceWithCacheFromDI,
  register: registerDataServiceInDI
} as const;
