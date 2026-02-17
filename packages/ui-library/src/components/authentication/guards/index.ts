/**
 * Auth Guards Export
 * 
 * Clean barrel export for authentication guard components following
 * decoupled architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Guard Components
export { default as AuthGuard } from './AuthGuard';
export type { IAuthGuardProps, IAuthGuardState } from './interfaces/IAuthGuard';

export { default as ProtectedRoute } from './ProtectedRoute';
export type { IProtectedRouteProps, IProtectedRouteState } from './interfaces/IProtectedRoute';

export { default as EnterpriseRoutesPattern } from './EnterpriseRoutesPattern';
export type { IEnterpriseRoutesPatternProps, IEnterpriseRoutesPatternState } from './interfaces/IEnterpriseRoutesPattern';

export { default as withAuth } from './withAuth';
export type { IWithAuthProps, IWithAuthState } from './interfaces/IWithAuth';

// Re-export common interfaces
export type { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
