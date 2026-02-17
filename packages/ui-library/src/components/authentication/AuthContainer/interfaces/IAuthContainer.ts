import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for AuthContainer component
 * 
 * @interface IAuthContainerProps
 * @property {ReactNode} children - Child components to render
 * @property {'login' | 'signup' | 'forgot-password'} [mode] - Authentication mode
 * @property {string} [title] - Container title
 * @property {string} [subtitle] - Container subtitle
 * @property {boolean} [showLogo] - Whether to show logo
 * @property {boolean} [showBackground] - Whether to show background
 * @property {'center' | 'left' | 'right'} [alignment] - Content alignment
 * @property {(mode: string) => void} [onModeChange] - Mode change handler
 */
export interface IAuthContainerProps extends ISharedComponentProps {
    children: ReactNode;
    mode?: 'login' | 'signup' | 'forgot-password';
    title?: string;
    subtitle?: string;
    showLogo?: boolean;
    showBackground?: boolean;
    alignment?: 'center' | 'left' | 'right';
    onModeChange?: (mode: string) => void;
}

/**
 * Auth container state interface
 * 
 * @interface IAuthContainerState
 * @property {string} currentMode - Current authentication mode
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} isTransitioning - Mode transition state
 */
export interface IAuthContainerState extends IBaseComponentState {
    currentMode: string;
    isLoading: boolean;
    isTransitioning: boolean;
}
