import { ReactNode } from "react";
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { IProtectedRouteProps } from './interfaces/ProtectedRoute';

/**
 * ProtectedRoute Component - Pure Presentational Implementation
 * 
 * Pure presentational component that renders protected route content.
 * This component only handles UI rendering based on props passed from the container.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 * 
 * @param {IProtectedRouteProps} props - Component props
 * @param {ReactNode} props.children - Child components to render if authenticated
 * @param {ThemeTokens} props.theme - Theme tokens for styling
 * @param {boolean} props.isAuthenticated - Authentication status
 * @param {boolean} props.hasPermission - Permission status
 * @param {any} props.authData - Authentication data
 * @param {boolean} props.isLoading - Loading state
 * @param {boolean} props.hasError - Error state
 * @param {Error|null} props.error - Error object if any
 * @param {string[]} props.requiredPermissions - Required permissions
 * @param {string} props.fallback - Fallback redirect path
 * @returns {JSX.Element} - Protected route component
 */
class ProtectedRoute extends BaseClassComponent<IProtectedRouteProps> {
    static displayName = 'ProtectedRoute';

    /**
     * Creates a new ProtectedRoute instance.
     * 
     * @param {IProtectedRouteProps} props - Component props
     */
    constructor(props: IProtectedRouteProps) {
        super(props);
    }

    /**
     * Main render method - pure presentational rendering
     * 
     * @returns {ReactNode} Rendered component
     */
    override render(): ReactNode {
        const { children, theme } = this.props;

        if (!theme) {
            throw new Error('ProtectedRoute component requires a theme prop');
        }

        return this.renderContent();
    }

    /**
     * Render content method - implements abstract method from BaseClassComponent
     * 
     * @returns {ReactNode} Rendered content
     */
    override renderContent(): ReactNode {
        const { children } = this.props;

        // This is now a pure presentational component
        // All business logic (authentication checks, redirects, loading states)
        // is handled by the ProtectedRouteContainer
        // This component simply renders the children when called

        return (
            <div
                className="protected-route"
                data-testid="protected-route"
                role="region"
                aria-label="Protected content"
            >
                {children}
            </div>
        );
    }
}

export default ProtectedRoute;
