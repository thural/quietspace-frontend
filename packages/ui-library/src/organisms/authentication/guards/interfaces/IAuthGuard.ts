import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * Base component props interface with theme integration
 */
export interface BaseComponentProps {
    /** Theme object for styling - REQUIRED for enterprise components */
    theme: ThemeTokens;
    /** Additional CSS class name */
    className?: string;
    /** Test ID for testing */
    testId?: string;
    /** ID attribute */
    id?: string;
    /** Click handler */
    onClick?: (event: React.MouseEvent) => void;
    /** Inline styles */
    style?: React.CSSProperties;
}

/**
 * Auth Guard Props Interface
 * 
 * Enterprise authentication guard component props with comprehensive
 * authentication and authorization support.
 */
export interface IAuthGuardProps extends BaseComponentProps {
    /** Child components to render when authenticated and authorized */
    children: ReactNode;
    /** Whether authentication is required - defaults to true */
    requireAuth?: boolean;
    /** Required roles for access */
    requiredRoles?: string[];
    /** Required permissions for access */
    requiredPermissions?: string[];
    /** Fallback component when unauthorized */
    fallback?: ReactNode;
    /** Unauthorized callback function */
    onUnauthorized?: () => void;
    /** Whether to enforce strict auth checking */
    strictMode?: boolean;
    /** Path to redirect when unauthorized - defaults to '/signin' */
    redirectPath?: string;
    /** Custom error message to display */
    error?: string;
    /** Authentication status - passed from container */
    isAuthenticated?: boolean;
    /** Authorization status - passed from container */
    isAuthorized?: boolean;
    /** Current user object - passed from container */
    user?: any;
    /** User permissions - passed from container */
    permissions?: string[];
    /** User roles - passed from container */
    roles?: string[];
    /** Loading state - passed from container */
    isLoading?: boolean;
    /** Error state - passed from container */
    isError?: boolean;
}

/**
 * Auth Guard State Interface
 * 
 * Enterprise authentication state with comprehensive tracking
 * for authentication, authorization, loading, and error states.
 */
export interface IAuthGuardState {
    /** Authentication status */
    isAuthenticated: boolean;
    /** User roles from authentication service */
    userRoles: string[];
    /** User permissions from authentication service */
    userPermissions: string[];
    /** Loading state during authentication checks */
    isLoading: boolean;
    /** Error state for authentication failures */
    isError: boolean;
    /** Authorization status based on roles and permissions */
    isAuthorized: boolean;
    /** Initialization state flag */
    isInitialized: boolean;
    /** Current location for redirect purposes */
    location: Location | null;
    /** Component mounted state for safe updates */
    isMounted: boolean;
    /** Error state for general failures */
    hasError: boolean;
    /** Error object when authentication fails */
    error: Error | null;
    /** Redirect state for navigation */
    redirect: { to: string; state: any } | null;
}
