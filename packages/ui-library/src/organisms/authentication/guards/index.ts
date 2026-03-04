/**
 * Authentication Guards Index
 * 
 * Enterprise authentication guard components with comprehensive
 * authentication and authorization support.
 * 
 * Exports:
 * - AuthGuard: Route-level authentication guard with enterprise features
 * - withAuth: Higher-order component for component-level authentication
 * - EnterpriseRoutesPattern: Enterprise routing patterns with layered authentication
 * - PermissionGate: Permission-based component renderer
 * - useAuth: Hook for authentication status and permissions
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */

// Main component exports
export { default as AuthGuard } from './AuthGuard';
export { default as withAuth } from './withAuth';
export { default as EnterpriseRoutesPattern } from './EnterpriseRoutesPattern';
export { default as EnterpriseRoutesContainer } from './EnterpriseRoutesPatternContainer';
export { useAuth, PermissionGate } from './withAuth';

// Interface exports
export type { IAuthGuardProps, IAuthGuardState } from './interfaces/IAuthGuard';
export type { IWithAuthProps, IUseAuthReturn } from './withAuth';
export type { IEnterpriseRoutesProps, IRouteLayer, IEnterpriseRoutesService } from './interfaces/EnterpriseRoutesPattern';

// Style exports
export {
    createAuthGuardStyles,
    createAuthGuardLoadingStyles,
    createAuthGuardErrorStyles,
    createAuthGuardUnauthorizedStyles,
    createAuthGuardButtonStyles
} from './styles/AuthGuard.styles';

export {
    createWithAuthStyles,
    createWithAuthLoadingStyles,
    createWithAuthErrorStyles
} from './styles/withAuth.styles';
