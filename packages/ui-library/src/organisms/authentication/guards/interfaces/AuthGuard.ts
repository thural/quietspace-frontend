/**
 * AuthGuard Component Interfaces
 * 
 * Defines TypeScript interfaces for the AuthGuard component
 * following enterprise architecture patterns with comprehensive type safety.
 */

export interface IAuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

export interface IAuthGuardState {
  isAuthenticated: boolean;
  isLoading: boolean;
  isError: boolean;
  isInitialized: boolean;
  location: Location | null;
  isMounted?: boolean;
  hasError?: boolean;
  error?: Error | null;
  redirect?: {
    to: string;
    state?: any;
  } | null;
}

export interface IAuthGuardService {
  initializeAuthState(): Promise<IAuthGuardState>;
  checkAuthentication(): Promise<boolean>;
  handleError(error: Error): void;
  shouldRedirect(state: IAuthGuardState, requireAuth: boolean): { shouldRedirect: boolean; to?: string };
}
