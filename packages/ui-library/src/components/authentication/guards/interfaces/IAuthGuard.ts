import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for AuthGuard component
 * 
 * @interface IAuthGuardProps
 * @property {ReactNode} children - Child components to render
 * @property {string[]} [requiredRoles] - Required roles for access
 * @property {string[]} [requiredPermissions] - Required permissions for access
 * @property {ReactNode} [fallback] - Fallback component when unauthorized
 * @property {() => void} [onUnauthorized] - Unauthorized callback
 * @property {boolean} [strictMode] - Whether to enforce strict auth checking
 * @property {string} [redirectPath] - Path to redirect when unauthorized
 */
export interface IAuthGuardProps extends ISharedComponentProps {
    children: ReactNode;
    requiredRoles?: string[];
    requiredPermissions?: string[];
    fallback?: ReactNode;
    onUnauthorized?: () => void;
    strictMode?: boolean;
    redirectPath?: string;
}

/**
 * Auth guard state interface
 * 
 * @interface IAuthGuardState
 * @property {boolean} isAuthenticated - Authentication status
 * @property {string[]} userRoles - User roles
 * @property {string[]} userPermissions - User permissions
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} isAuthorized - Authorization status
 */
export interface IAuthGuardState extends IBaseComponentState {
    isAuthenticated: boolean;
    userRoles: string[];
    userPermissions: string[];
    isLoading: boolean;
    isAuthorized: boolean;
}
