/**
 * Authentication Module Public API
 *
 * Clean public interface for authentication system following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public types and interfaces
export * from './types/index';
export * from './interfaces/index';

// Public configuration
export * from './config/index';

// Public API - Clean interface for consumers
export {
    AuthModuleFactory
} from './AuthModule';

// Utility functions - Enhanced workflow API
export {
    createCompleteAuthService,
    getAuthCoreCapabilities,
    getAuthManagementCapabilities,
    getAllAuthCapabilities,
    performAuthWithToken,
    performValidateAndRefresh,
    performManageUser,
    performManageProviders,
    performCompleteAuthentication,
    getServiceHealthStatus
} from './utils/authWorkflows';

// Utility functions - Clean API
export {
    validateAuthConfig,
    createAuthConfig,
    mergeAuthConfigs,
    getDefaultAuthConfig,
    resetAuthConfig,
    exportAuthConfig,
    importAuthConfig
} from './utils';

// Module information
export const AUTH_MODULE_VERSION = '1.0.0';

export const AUTH_MODULE_INFO = {
  name: 'QuietSpace Core Authentication',
  version: AUTH_MODULE_VERSION,
  description: 'Enterprise authentication system with multi-provider support and security features',
  features: [
    'Multi-provider authentication',
    'Token management and refresh',
    'Security monitoring and audit',
    'MFA support',
    'Session management',
    'Dependency injection support',
    'Enterprise-grade security',
    'Performance monitoring'
  ]
};
