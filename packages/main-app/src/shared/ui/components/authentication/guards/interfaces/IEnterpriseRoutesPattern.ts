import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Route configuration interface
 */
export interface IRouteConfig {
    path: string;
    component: ReactNode;
    exact?: boolean;
    requiredRoles?: string[];
    requiredPermissions?: string[];
    redirectTo?: string;
}

/**
 * Props for EnterpriseRoutesPattern component
 * 
 * @interface IEnterpriseRoutesPatternProps
 * @property {IRouteConfig[]} routes - Route configurations
 * @property {ReactNode} [fallback] - Fallback component for unauthorized access
 * @property {string} [defaultRedirect] - Default redirect path
 * @property {boolean} [strictMode] - Whether to enforce strict route checking
 * @property {(route: IRouteConfig) => void} [onRouteChange] - Route change handler
 */
export interface IEnterpriseRoutesPatternProps extends ISharedComponentProps {
    routes: IRouteConfig[];
    fallback?: ReactNode;
    defaultRedirect?: string;
    strictMode?: boolean;
    onRouteChange?: (route: IRouteConfig) => void;
}

/**
 * Enterprise routes pattern state interface
 * 
 * @interface IEnterpriseRoutesPatternState
 * @property {IRouteConfig} currentRoute - Currently active route
 * @property {boolean} isAuthenticated - Authentication status
 * @property {string[]} userRoles - User roles
 * @property {string[]} userPermissions - User permissions
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 */
export interface IEnterpriseRoutesPatternState extends IBaseComponentState {
    currentRoute: IRouteConfig;
    isAuthenticated: boolean;
    userRoles: string[];
    userPermissions: string[];
    isLoading: boolean;
}
