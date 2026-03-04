/**
 * Protected Route Component - Pure UI Component
 * 
 * Pure protected route component that renders UI without internal state management.
 * All business logic is handled by ProtectedRouteContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Protected route component props interface
 */
export interface IProtectedRouteProps {
    /** Child components to render if authenticated */
    children: ReactNode;
    /** Authentication status */
    isAuthenticated?: boolean;
    /** Permission status */
    hasPermission?: boolean;
    /** Authentication data */
    authData?: any;
    /** Loading state */
    isLoading?: boolean;
    /** Error state */
    hasError?: boolean;
    /** Error object if any */
    error?: Error | null;
    /** Required permissions */
    requiredPermissions?: string[];
    /** Fallback redirect path */
    fallback?: string;
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    /** Additional CSS class name */
    className?: string;
    /** Test ID for testing */
    testId?: string;
    /** Loading component to show */
    loadingComponent?: ReactNode;
    /** Error component to show */
    errorComponent?: ReactNode;
    /** Fallback component to show */
    fallbackComponent?: ReactNode;
}

/**
 * Protected Route Pure Component
 * 
 * Renders a protected route without internal state management.
 * All business logic is handled by container component.
 */
export class ProtectedRoute extends PureComponent<IProtectedRouteProps> {
    static displayName = 'ProtectedRoute';

    static defaultProps: Partial<IProtectedRouteProps> = {
        isAuthenticated: false,
        hasPermission: false,
        isLoading: false,
        hasError: false
    };

    /**
     * Render loading state
     */
    private renderLoading = (): ReactNode => {
        const { theme, loadingComponent } = this.props;

        if (loadingComponent) {
            return loadingComponent;
        }

        const loadingStyles = css`
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 200px;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.lg};
    `;

        return (
            <div className={loadingStyles}>
                <div>Loading...</div>
            </div>
        );
    };

    /**
     * Render error state
     */
    private renderError = (): ReactNode => {
        const { theme, error, errorComponent } = this.props;

        if (errorComponent) {
            return errorComponent;
        }

        const errorStyles = css`
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      min-height: 200px;
      color: ${theme.colors.semantic.error};
      font-size: ${theme.typography.fontSize.lg};
      text-align: center;
    `;

        return (
            <div className={errorStyles}>
                <div>Access Error</div>
                {error && <div style={{ fontSize: theme.typography.fontSize.sm, marginTop: theme.spacing.sm }}>{error.message}</div>}
            </div>
        );
    };

    /**
     * Render unauthorized state
     */
    private renderUnauthorized = (): ReactNode => {
        const { theme, fallbackComponent } = this.props;

        if (fallbackComponent) {
            return fallbackComponent;
        }

        const unauthorizedStyles = css`
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      min-height: 200px;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.lg};
      text-align: center;
    `;

        return (
            <div className={unauthorizedStyles}>
                <div>Access Denied</div>
                <div style={{ fontSize: theme.typography.fontSize.sm, marginTop: theme.spacing.sm }}>
                    You don't have permission to access this resource.
                </div>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): ReactNode {
        const {
            children,
            theme,
            className,
            testId,
            isAuthenticated = false,
            hasPermission = false,
            isLoading = false,
            hasError = false
        } = this.props;

        if (!theme) {
            throw new Error('ProtectedRoute component requires a theme prop');
        }

        const containerStyles = css`
      position: relative;
      display: contents;
    `;

        // Render based on state
        if (isLoading) {
            return this.renderLoading();
        }

        if (hasError) {
            return this.renderError();
        }

        if (!isAuthenticated || !hasPermission) {
            return this.renderUnauthorized();
        }

        return (
            <div
                className={cx(containerStyles, className)}
                data-testid={testId || 'protected-route'}
                role="region"
                aria-label="Protected content"
            >
                {children}
            </div>
        );
    }
}

export default ProtectedRoute;