/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Workflows Features Bundle
 *
 * Provides authentication workflow functionality including:
 * - Complete authentication workflows
 * - User management workflows
 * - Provider management workflows
 * - Health check workflows
 */

// Enhanced workflow API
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
} from '../../utils/authWorkflows';

// Module information
export const AUTH_WORKFLOWS_VERSION = '1.0.0';
