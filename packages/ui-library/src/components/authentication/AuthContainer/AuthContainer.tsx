import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';
import { IAuthContainerProps, IAuthContainerState } from './interfaces/IAuthContainer';
import {
    createAuthContainerStyles,
    createGreetingSectionStyles,
    createBrandTitleStyles,
    createPrimaryTextStyles,
    createSecondaryTextStyles,
    createFormContainerStyles,
    createSecurityMonitorStyles
} from "./styles/AuthContainer.styles";
import ActivationForm from "../ActivationForm";
import LoginForm from "../LoginForm";
import SignupForm from "../SignupForm";

/**
 * AuthContainer component manages authentication forms (Login, Signup, Activation).
 * 
 * Converted to functional component following enterprise patterns with proper
 * interface/style separation and theme integration.
 */
const AuthContainer: React.FC<IAuthContainerProps> = (props) => {
    const {
        children,
        mode = 'login',
        title = 'Welcome to QuietSpace',
        subtitle = 'social media without distraction',
        showLogo = true,
        showBackground = true,
        alignment = 'center',
        onModeChange
    } = props;

    const [currentMode, setCurrentMode] = React.useState(mode);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isTransitioning, setIsTransitioning] = React.useState(false);

    // Create theme object for styles
    const theme: ThemeTokens = {
        colors: {
            primary: '#007bff',
            secondary: '#6c757d',
            success: '#28a745',
            warning: '#ffc107',
            danger: '#dc3545',
            info: '#17a2b8',
            light: '#f8f9fa',
            dark: '#343a40',
            background: {
                primary: '#ffffff',
                secondary: '#f8f9fa'
            },
            text: {
                primary: '#212529',
                secondary: '#6c757d',
                tertiary: '#868e96'
            },
            border: {
                primary: '#dee2e6',
                secondary: '#ced4da'
            }
        },
        spacing: {
            xs: '0.25rem',
            sm: '0.5rem',
            md: '1rem',
            lg: '1.5rem',
            xl: '2rem'
        },
        typography: {
            fontFamily: {
                primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            },
            fontSize: {
                h1: '3rem',
                h2: '2rem',
                md: '1rem'
            },
            fontWeight: {
                bold: '600',
                medium: '500',
                regular: '400'
            }
        },
        radius: {
            lg: '0.5rem',
            md: '0.375rem'
        }
    } as ThemeTokens;

    const handleModeChange = (newMode: string) => {
        setIsTransitioning(true);
        setCurrentMode(newMode);
        if (onModeChange) {
            onModeChange(newMode);
        }
        setTimeout(() => setIsTransitioning(false), 300);
    };

    const renderForm = (): React.ReactNode => {
        const formProps = {
            onLoginClick: () => handleModeChange('login'),
            onSignupClick: () => handleModeChange('signup'),
            onSubmit: async () => {
                setIsLoading(true);
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                setIsLoading(false);
            }
        };

        switch (currentMode) {
            case 'signup':
                return <SignupForm {...formProps} />;
            case 'login':
                return <LoginForm {...formProps} />;
            case 'forgot-password':
                return (
                    <div style={{ textAlign: 'center', padding: getSpacing(theme, 'lg') }}>
                        <h3>Password Reset</h3>
                        <p>Password reset functionality coming soon.</p>
                        <button onClick={() => handleModeChange('login')}>
                            Back to Login
                        </button>
                    </div>
                );
            default:
                return <LoginForm {...formProps} />;
        }
    };

    const renderModeSwitcher = (): React.ReactNode => {
        return (
            <div style={{
                display: 'flex',
                gap: getSpacing(theme, 'md'),
                justifyContent: 'center',
                marginBottom: getSpacing(theme, 'lg')
            }}>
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
            </div>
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