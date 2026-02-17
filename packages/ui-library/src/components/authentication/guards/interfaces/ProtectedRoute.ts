/**
 * ProtectedRoute Component Interfaces
 * 
 * Defines TypeScript interfaces for the ProtectedRoute component
 * following enterprise architecture patterns with comprehensive type safety.
 */

export interface IProtectedRouteProps {
  children: React.ReactNode;
  requiredPermissions?: string[];
  fallback?: string;
}

export interface IProtectedRouteState {
  isAuthenticated: boolean;
  isLoading: boolean;
  hasPermission: boolean;
  authData: any;
  location: any;
  isMounted: boolean;
  hasError: boolean;
  error?: Error | null;
}

export interface IProtectedRouteService {
  checkAuthentication(): Promise<boolean>;
  checkPermissions(authData: any, requiredPermissions: string[]): boolean;
  handleError(error: Error): void;
  shouldRedirect(state: IProtectedRouteProps, requiredPermissions: string[]): { shouldRedirect: boolean; to?: string };
}
