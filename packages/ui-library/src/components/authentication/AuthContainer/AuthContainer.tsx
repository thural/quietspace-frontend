import React from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { Button } from "../../interactive";
import { Title, Text } from "../../typography";
import {
    createAuthContainerStyles,
    createGreetingSectionStyles,
    createBrandTitleStyles,
    createPrimaryTextStyles,
    createSecondaryTextStyles,
    createFormContainerStyles,
    createSecurityMonitorStyles
} from "./styles/AuthContainer.styles";
import { IAuthContainerProps, IAuthContainerState } from "./interfaces/IAuthContainer";
import type { ThemeTokens } from '@quiet-space/core-theming';
import ActivationForm from "../ActivationForm";
import LoginForm from "../LoginForm";
import SignupForm from "../SignupForm";

/**
 * AuthContainer Component
 * 
 * Enterprise-grade authentication container that manages authentication forms
 * (Login, Signup, Activation) with class-based architecture and theme integration.
 * 
 * @example
 * ```tsx
 * <AuthContainer 
 *   mode="login"
 *   title="Welcome to QuietSpace"
 *   theme={theme}
 * >
 *   <LoginForm onSubmit={handleSubmit} theme={theme} />
 * </AuthContainer>
 * ```
 */
export class AuthContainer extends BaseClassComponent<IAuthContainerProps, IAuthContainerState> {
    protected override getInitialState(): Partial<IAuthContainerState> {
        return {
            mounted: false,
            currentMode: this.props.mode || 'login',
            isLoading: false,
            isTransitioning: false
        };
    }

    protected override onMount(): void {
        super.onMount();
        this.safeSetState({ mounted: true });
    }

    /**
     * Handle mode change
     */
    private handleModeChange = (newMode: string): void => {
        const { onModeChange } = this.props;
        this.safeSetState({
            currentMode: newMode,
            isTransitioning: true
        });

        // Reset transition after animation
        setTimeout(() => {
            this.safeSetState({ isTransitioning: false });
        }, 300);

        onModeChange?.(newMode);
    };

    /**
     * Render mode switcher buttons
     */
    private renderModeSwitcher = (): React.ReactNode => {
        const { currentMode } = this.state;
        const { theme } = this.props;

        return (
            <div style={{
                display: 'flex',
                gap: theme.spacing.sm,
                marginBottom: theme.spacing.lg
            }}>
                <Button
                    onClick={() => this.handleModeChange('login')}
                    variant={currentMode === 'login' ? 'primary' : 'secondary'}
                    theme={theme}
                >
                    Login
                </Button>
                <Button
                    onClick={() => this.handleModeChange('signup')}
                    variant={currentMode === 'signup' ? 'primary' : 'secondary'}
                    theme={theme}
                >
                    Sign Up
                </Button>
            </div>
        );
    };

    /**
     * Render form based on current mode
     */
    private renderForm = (): React.ReactNode => {
        const { currentMode } = this.state;
        const { onLogin, onSignup, onActivate, theme } = this.props;

        switch (currentMode) {
            case 'login':
                return (
                    <LoginForm
                        onSubmit={onLogin}
                        onSignupClick={() => this.handleModeChange('signup')}
                        theme={theme}
                    />
                );
            case 'signup':
                return (
                    <SignupForm
                        onSubmit={onSignup}
                        onLoginClick={() => this.handleModeChange('login')}
                        theme={theme}
                    />
                );
            case 'activate':
                return (
                    <ActivationForm
                        onSubmit={onActivate}
                        theme={theme}
                    />
                );
            default:
                return null;
        }
    };

    protected override renderContent(): React.ReactNode {
        const {
            title = 'Welcome to QuietSpace',
            subtitle = 'Your private space for free expression',
            showLogo = true,
            showBackground = true,
            children,
            className,
            theme
        } = this.props;

        const { currentMode, isLoading, isTransitioning } = this.state;

        return (
            <div className={cx(createAuthContainerStyles(theme), className)}>
                {showBackground && (
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 20% 80%, rgba(0, 123, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(108, 117, 125, 0.1) 0%, transparent 50%)',
                        zIndex: 0
                    }} />
                )}

                <div className={createGreetingSectionStyles(theme)}>
                    {showLogo && (
                        <Title variant="h1" className={createBrandTitleStyles(theme)}>
                            QuietSpace
                        </Title>
                    )}
                    <Text size="lg" className={createPrimaryTextStyles(theme)} theme={theme}>
                        {subtitle}
                    </Text>
                    <Text size="md" className={createSecondaryTextStyles(theme)} theme={theme}>
                        where free speech and privacy is the priority
                    </Text>
                </div>

                <div
                    className={createFormContainerStyles(theme)}
                    style={{
                        opacity: isTransitioning ? 0.7 : 1,
                        transition: 'opacity 0.3s ease'
                    }}
                >
                    {this.renderModeSwitcher()}
                    {children || this.renderForm()}
                </div>

                {/* Security Monitor - Development Only */}
                {process.env.NODE_ENV === 'development' && (
                    <div className={createSecurityMonitorStyles(theme)}>
                        <Title variant="h4">Development Monitor</Title>
                        <Text size="sm" theme={theme}>Current Mode: {currentMode}</Text>
                        <Text size="sm" theme={theme}>Loading: {isLoading ? 'Yes' : 'No'}</Text>
                        <Text size="sm" theme={theme}>Transitioning: {isTransitioning ? 'Yes' : 'No'}</Text>
                    </div>
                )}
            </div>
        );
    }
}

export default AuthContainer;