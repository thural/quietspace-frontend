import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "../../../base/BaseClassComponent";
import { ReactNode } from "react";
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for AuthContainer component
 * 
 * @interface IAuthContainerProps
 * @property {ReactNode} [children] - Child components to render
 * @property {'login' | 'signup' | 'activate'} [mode] - Authentication mode
 * @property {string} [title] - Container title
 * @property {string} [subtitle] - Container subtitle
 * @property {boolean} [showLogo] - Whether to show logo
 * @property {boolean} [showBackground] - Whether to show background
 * @property {(mode: string) => void} [onModeChange] - Mode change handler
 * @property {(email: string, password: string) => Promise<void>} [onLogin] - Login handler
 * @property {(formData: any) => Promise<void>} [onSignup] - Signup handler
 * @property {(data: any) => Promise<void>} [onActivate] - Activation handler
 * @property {ThemeTokens} theme - Theme tokens (required)
 * @property {string} [className] - Additional CSS classes
 * @property {string} [testId] - Test ID for testing
 */
export interface IAuthContainerProps extends IBaseComponentProps {
    children?: ReactNode;
    mode?: 'login' | 'signup' | 'activate';
    title?: string;
    subtitle?: string;
    showLogo?: boolean;
    showBackground?: boolean;
    onModeChange?: (mode: string) => void;
    onLogin?: (email: string, password: string) => Promise<void>;
    onSignup?: (formData: any) => Promise<void>;
    onActivate?: (data: any) => Promise<void>;
    theme: ThemeTokens;
    className?: string;
    testId?: string;
}

/**
 * Auth container state interface
 * 
 * @interface IAuthContainerState
 * @property {string} currentMode - Current authentication mode
 * @property {boolean} isLoading - Loading state
 * @property {boolean} isTransitioning - Mode transition state
 * @property {boolean} mounted - Component mounted state
 */
export interface IAuthContainerState extends IBaseComponentState {
    currentMode: string;
    isLoading: boolean;
    isTransitioning: boolean;
    mounted: boolean;
}
