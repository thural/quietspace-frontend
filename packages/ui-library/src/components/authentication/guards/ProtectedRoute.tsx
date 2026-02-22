import { Navigate, useLocation } from "react-router-dom";
import { ReactNode } from "react";
// TODO: Update import path - React hooks moved to main-app
// TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
import { LoadingSpinner } from "@/shared/ui/components";
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { IProtectedRouteProps, IProtectedRouteState } from './interfaces/ProtectedRoute';

/**
 * ProtectedRoute Service - Handles route protection logic and validation
 */
class ProtectedRouteService {
    private featureAuth: any;

    constructor(featureAuth: any) {
        this.featureAuth = featureAuth;
    }

    /**
     * Check authentication status
     */
    async checkAuthentication(): Promise<boolean> {
        try {
            return this.featureAuth.isAuthenticated;
        } catch (error) {
            console.error('Authentication check failed:', error);
            return false;
        }
    }

    /**
     * Check if user has required permissions
     */
    checkPermissions(authData: any, requiredPermissions: string[]): boolean {
        if (!requiredPermissions || requiredPermissions.length === 0) {
            return true;
        }

        return requiredPermissions.every(permission =>
            authData?.user?.permissions?.includes(permission)
        );
    }

    /**
     * Handle route protection errors
     */
    handleError(error: Error): void {
        console.error('ProtectedRoute error:', error);
    }

    /**
     * Determine if redirect is needed
     */
    shouldRedirect(isAuthenticated: boolean, hasPermission: boolean): { shouldRedirect: boolean; to?: string } {
        // Redirect to signin if not authenticated
        if (!isAuthenticated) {
            return { shouldRedirect: true, to: '/signin' };
        }

        // Redirect to unauthorized if no permission
        if (!hasPermission) {
            return { shouldRedirect: true, to: '/unauthorized' };
        }

        return { shouldRedirect: false };
    }

    /**
     * Check if loading state should be shown
     */
    shouldShowLoading(authData: any, isAuthenticated: boolean): boolean {
        // Show loading spinner while checking authentication
        // Note: useFeatureAuth doesn't have isLoading, so we assume auth state is ready
        return !authData && !isAuthenticated;
    }
}

/**
 * ProtectedRoute Component - Class-based implementation
 * 
 * ProtectedRoute component for route-level security.
 * 
 * Protects routes by checking authentication status and optional permissions.
 * Redirects unauthenticated users to signin page.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IProtectedRouteProps} props - Component props
 * @param {ReactNode} props.children - Child components to render if authenticated
 * @param {string[]} props.requiredPermissions - Optional permissions required
 * @param {string} props.fallback - Optional redirect path (defaults to /signin)
 * @returns {JSX.Element} - Protected route component
 */
class ProtectedRoute extends BaseClassComponent<IProtectedRouteProps, IProtectedRouteState> {
    private protectedRouteService: ProtectedRouteService;
    private featureAuth: any;
    private location: any;

    constructor(props: IProtectedRouteProps) {
        super(props);

        this.featureAuth = useFeatureAuth();
        this.protectedRouteService = new ProtectedRouteService(this.featureAuth);
        this.location = useLocation();

        this.state = {
            isAuthenticated: false,
            isLoading: true,
            hasPermission: false,
            authData: null,
            location: null,
            isMounted: false,
            hasError: false,
            error: null
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeRouteProtection();
    }

    override componentDidUpdate(prevProps: IProtectedRouteProps): void {
        if (prevProps.requiredPermissions !== this.props.requiredPermissions) {
            this.checkPermissions();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Initialize route protection
     */
    private initializeRouteProtection = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            const isAuthenticated = await this.protectedRouteService.checkAuthentication();
            const authData = this.featureAuth.authData;

            this.setState({
                isAuthenticated,
                authData,
                location: this.location,
                isLoading: false
            });

            // Check permissions after authentication is determined
            this.checkPermissions();

        } catch (error) {
            this.protectedRouteService.handleError(error as Error);
            this.setState({
                isAuthenticated: false,
                hasPermission: false,
                isLoading: false,
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Check permissions
     */
    private checkPermissions = (): void => {
        const { requiredPermissions = [] } = this.props;
        const { authData } = this.state;

        const hasPermission = this.protectedRouteService.checkPermissions(authData, requiredPermissions);

        this.setState({ hasPermission });
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return <LoadingSpinner size="md" />;
    };

    /**
     * Render redirect
     */
    private renderRedirect = (to: string, state?: any): React.ReactNode => {
        return <Navigate to={to} state={state} replace />;
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { children, requiredPermissions = [], fallback = '/signin' } = this.props;
        const { isAuthenticated, hasPermission, authData, isLoading } = this.state;

        // Show loading spinner while checking authentication
        if (isLoading || this.protectedRouteService.shouldShowLoading(authData, isAuthenticated)) {
            return this.renderLoadingState();
        }

        // Check for redirects
        const redirectDecision = this.protectedRouteService.shouldRedirect(isAuthenticated, hasPermission);
        if (redirectDecision.shouldRedirect) {
            const to = redirectDecision.to || fallback;
            const state = to === '/signin' ? { from: this.location } : undefined;
            return this.renderRedirect(to, state);
        }

        // Render children if authenticated and authorized
        return <>{children}</>;
    }
}

export default ProtectedRoute;
