/**
 * BaseButton Shared Component
 * 
 * Universal button logic shared across all platforms (web, windows, macos, linux, ios, android).
 * Contains 80% of button functionality including theming, state management, and base interactions.
 */

import React, { ReactNode } from 'react';
import { BaseClassComponent } from '@/shared/base/BaseClassComponent';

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

export class BaseButton extends BaseClassComponent<IBaseButtonProps, IBaseButtonState> {
    constructor(props: IBaseButtonProps) {
        super(props);
        this.state = {
            isPressed: false,
            isFocused: false,
            isHovered: false,
            isLoading: props.loading || false
        };
    }

    // 🎯 UNIVERSAL LOGIC (80% shared across platforms)
    
    protected getButtonClasses(): string {
        const { variant = 'primary', size = 'md', fullWidth, rounded, outlined, gradient, disabled } = this.props;
        const { isPressed, isFocused, isHovered, isLoading } = this.state;
        
        // Base classes (platform-agnostic)
        let classes = 'btn';
        
        // Variant classes
        classes += ` btn-${variant}`;
        
        // Size classes
        classes += ` btn-${size}`;
        
        // State classes
        if (disabled) classes += ' btn-disabled';
        if (isPressed) classes += ' btn-pressed';
        if (isFocused) classes += ' btn-focused';
        if (isHovered) classes += ' btn-hovered';
        if (isLoading) classes += ' btn-loading';
        
        // Modifier classes
        if (fullWidth) classes += ' btn-full-width';
        if (rounded) classes += ' btn-rounded';
        if (outlined) classes += ' btn-outlined';
        if (gradient) classes += ' btn-gradient';
        
        return classes;
    }
    
    protected getButtonStyles(): any {
        const { theme, style, variant = 'primary', size = 'md', fullWidth, rounded, outlined, gradient } = this.props;
        const { isPressed, isFocused, isHovered, isLoading } = this.state;
        
        // Base styles (React Native compatible)
        const baseStyles: any = {
            // Platform-agnostic styling
            opacity: this.props.disabled ? 0.5 : 1,
            cursor: this.props.disabled ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease-in-out',
            ...style
        };
        
        // Theme-based styling
        if (theme) {
            baseStyles.backgroundColor = theme.colors?.[variant]?.background || theme.colors?.primary;
            baseStyles.color = theme.colors?.[variant]?.text || theme.colors?.white;
            baseStyles.borderColor = theme.colors?.[variant]?.border || theme.colors?.primary;
        }
        
        // Size-based styling
        const sizeStyles = {
            xs: { padding: '4px 8px', fontSize: '12px', minHeight: '24px' },
            sm: { padding: '6px 12px', fontSize: '14px', minHeight: '32px' },
            md: { padding: '8px 16px', fontSize: '16px', minHeight: '40px' },
            lg: { padding: '12px 24px', fontSize: '18px', minHeight: '48px' },
            xl: { padding: '16px 32px', fontSize: '20px', minHeight: '56px' }
        };
        
        Object.assign(baseStyles, sizeStyles[size] || sizeStyles.md);
        
        // State-based styling
        if (isPressed) {
            baseStyles.transform = 'scale(0.98)';
        }
        
        if (isHovered && !this.props.disabled) {
            baseStyles.transform = 'scale(1.02)';
        }
        
        if (isLoading) {
            baseStyles.pointerEvents = 'none';
        }
        
        // Modifier styles
        if (fullWidth) {
            baseStyles.width = '100%';
        }
        
        if (rounded) {
            baseStyles.borderRadius = '9999px';
        } else {
            baseStyles.borderRadius = '6px';
        }
        
        if (outlined && !gradient) {
            baseStyles.backgroundColor = 'transparent';
            baseStyles.borderWidth = '1px';
            baseStyles.borderStyle = 'solid';
        }
        
        return baseStyles;
    }
    
    protected handleBasePress = () => {
        if (this.props.disabled || this.state.isLoading) return;
        
        // Universal press handling
        this.setState({ isPressed: true });
        
        // Call platform-specific handlers
        if (this.props.onPress) {
            this.props.onPress();
        }
        
        if (this.props.onClick) {
            this.props.onClick();
        }
        
        // Reset press state after animation
        setTimeout(() => {
            this.setState({ isPressed: false });
        }, 150);
    };
    
    protected handleFocusIn = () => {
        if (this.props.disabled) return;
        this.setState({ isFocused: true });
    };
    
    protected handleFocusOut = () => {
        this.setState({ isFocused: false });
    };
    
    protected handleHoverIn = () => {
        if (this.props.disabled) return;
        this.setState({ isHovered: true });
    };
    
    protected handleHoverOut = () => {
        this.setState({ isHovered: false });
    };
    
    protected setLoading = (loading: boolean) => {
        this.setState({ isLoading: loading });
    };
    
    protected setElementRef = (ref: any) => {
        this.elementRef = ref;
    };
    
    // 🎯 ABSTRACT METHOD - IMPLEMENTED BY PLATFORM-SPECIFIC CLASSES
    protected renderPlatformButton(): ReactNode {
        // This method must be implemented by platform-specific Button classes
        throw new Error('renderPlatformButton() must be implemented by platform-specific Button class');
    }
    
    // 🎯 UNIVERSAL RENDER LOGIC
    protected renderContent(): ReactNode {
        const { children, loading } = this.state;
        
        if (loading) {
            return (
                <div className="btn-loading-spinner">
                    <div className="spinner" />
                    {children && <span className="btn-text">{children}</span>}
                </div>
            );
        }
        
        return children;
    }
    
    render(): ReactNode {
        const { disabled, testId, id, accessible, accessibilityLabel, accessibilityHint, accessibilityRole } = this.props;
        
        return this.renderPlatformButton();
    }
}

export default BaseButton;
