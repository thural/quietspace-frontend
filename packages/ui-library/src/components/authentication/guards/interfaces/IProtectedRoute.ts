import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for ProtectedRoute component
 * 
 * @interface IProtectedRouteProps
 * @property {ReactNode} children - Child components to render
 * @property {string[]} [requiredRoles] - Required roles for access
 * @property {string[]} [requiredPermissions] - Required permissions for access
 * @property {string} [redirectTo] - Redirect path when unauthorized
 * @property {ReactNode} [fallback] - Fallback component when unauthorized
 * @property {boolean} [exact] - Whether path matching should be exact
 * @property {string} [path] - Route path
 */
export interface IProtectedRouteProps extends ISharedComponentProps {
    children: ReactNode;
    requiredRoles?: string[];
    requiredPermissions?: string[];
    redirectTo?: string;
    fallback?: ReactNode;
    exact?: boolean;
    path?: string;
}

/**
 * Protected route state interface
 * 
 * @interface IProtectedRouteState
 * @property {boolean} isAuthenticated - Authentication status
 * @property {boolean} isAuthorized - Authorization status
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {string} redirectPath - Calculated redirect path
 */
export interface IProtectedRouteState extends IBaseComponentState {
    isAuthenticated: boolean;
    isAuthorized: boolean;
    isLoading: boolean;
    redirectPath: string;
}
