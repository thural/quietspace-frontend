/**
 * BaseButton Shared Interface
 * 
 * Universal button interface shared across all platforms.
 * React Native compatible for cross-platform consistency.
 */

import { ReactNode } from 'react';

// 🎯 UNIVERSAL INTERFACE (React Native compatible)
export interface IBaseButtonProps {
    // Core props (React Native compatible)
    children?: ReactNode;
    disabled?: boolean;
    testId?: string;
    id?: string;
    
    // Styling props
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    fullWidth?: boolean;
    rounded?: boolean;
    outlined?: boolean;
    gradient?: boolean;
    
    // Theme and styling
    theme?: any; // Will be typed with ThemeTokens
    className?: string;
    style?: any; // React Native compatible style object
    
    // Base interactions
    onPress?: () => void;
    onClick?: (event?: any) => void;
    
    // Loading state
    loading?: boolean;
    
    // Accessibility
    accessible?: boolean;
    accessibilityLabel?: string;
    accessibilityHint?: string;
    accessibilityRole?: string;
}

export interface IBaseButtonState {
    isPressed: boolean;
    isFocused: boolean;
    isHovered: boolean;
    isLoading: boolean;
}

export type BaseButtonRef = {
    setLoading: (loading: boolean) => void;
    focus: () => void;
    blur: () => void;
    getElement: () => HTMLElement | null;
};
