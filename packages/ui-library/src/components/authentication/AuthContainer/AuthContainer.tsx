import React from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent } from "../../../shared/base/BaseClassComponent";
import { createAuthContainerStyles, createGreetingSectionStyles, createBrandTitleStyles, createPrimaryTextStyles, createSecondaryTextStyles, createFormContainerStyles, createSecurityMonitorStyles } from "./styles/AuthContainer.styles";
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
    }
}>
                <button
                    onClick={() => handleModeChange('login')}
                    style={{
                        padding: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
                        border: currentMode === 'login' ? `1px solid ${getColor(theme, 'primary')}` : '1px solid transparent',
                        backgroundColor: currentMode === 'login' ? getColor(theme, 'primary') : 'transparent',
                        color: currentMode === 'login' ? 'white' : getColor(theme, 'text.primary'),
                        borderRadius: getRadius(theme, 'md'),
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}
                >
                    Login
                </button>
                <button
                    onClick={() => handleModeChange('signup')}
                    style={{
                        padding: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
                        border: currentMode === 'signup' ? `1px solid ${getColor(theme, 'primary')}` : '1px solid transparent',
                        backgroundColor: currentMode === 'signup' ? getColor(theme, 'primary') : 'transparent',
                        color: currentMode === 'signup' ? 'white' : getColor(theme, 'text.primary'),
                        borderRadius: getRadius(theme, 'md'),
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}
                >
                    Sign Up
                </button>
            </div >
        );
    };

return (
    <div className={createAuthContainerStyles(theme)}>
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
                <h1 className={createBrandTitleStyles(theme)}>QuietSpace</h1>
            )}
            <p className={createPrimaryTextStyles(theme)}>{subtitle}</p>
            <p className={createSecondaryTextStyles(theme)}>where free speech and privacy is the priority</p>
        </div>

        <div className={createFormContainerStyles(theme)} style={{
            opacity: isTransitioning ? 0.7 : 1,
            transition: 'opacity 0.3s ease'
        }}>
            {renderModeSwitcher()}
            {children || renderForm()}
        </div>

        {/* Security Monitor - Development Only */}
        {process.env.NODE_ENV === 'development' && (
            <div className={createSecurityMonitorStyles(theme)}>
                <h4>Development Monitor</h4>
                <p>Current Mode: {currentMode}</p>
                <p>Loading: {isLoading ? 'Yes' : 'No'}</p>
                <p>Transitioning: {isTransitioning ? 'Yes' : 'No'}</p>
            </div>
        )}
    </div>
);
};

export default AuthContainer;