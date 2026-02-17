import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for withAuth HOC
 * 
 * @interface IWithAuthProps
 * @property {ReactNode} children - Child components to render
 * @property {string[]} [requiredRoles] - Required roles for access
 * @property {string[]} [requiredPermissions] - Required permissions for access
 * @property {ReactNode} [fallback] - Fallback component when unauthorized
 * @property {() => void} [onUnauthorized] - Unauthorized callback
 * @property {boolean} [strictMode] - Whether to enforce strict auth checking
 */
export interface IWithAuthProps extends ISharedComponentProps {
    children: ReactNode;
    requiredRoles?: string[];
    requiredPermissions?: string[];
    fallback?: ReactNode;
    onUnauthorized?: () => void;
    strictMode?: boolean;
}

/**
 * withAuth HOC state interface
 * 
 * @interface IWithAuthState
 * @property {boolean} isAuthenticated - Authentication status
 * @property {string[]} userRoles - User roles
 * @property {string[]} userPermissions - User permissions
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} isAuthorized - Authorization status
 */
export interface IWithAuthState extends IBaseComponentState {
    isAuthenticated: boolean;
    userRoles: string[];
    userPermissions: string[];
    isLoading: boolean;
    isAuthorized: boolean;
}
