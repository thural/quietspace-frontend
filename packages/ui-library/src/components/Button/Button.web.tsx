/**
 * Web Button Component
 * 
 * React DOM implementation for web platform.
 * Extends BaseButton with web-specific features and optimizations.
 */

import React from 'react';
import BaseButton, { IBaseButtonProps } from './BaseButton.shared';
import { featureGuard } from '@/shared/decorators/featureGuard';

// 🎯 WEB-SPECIFIC INTERFACE
export interface IWebButtonProps extends IBaseButtonProps {
    // Web-specific props
    type?: 'button' | 'submit' | 'reset';
    href?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    rel?: string;
    download?: string;
    
    // Web-specific features
    onWebClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onNavigate?: (url: string) => void;
    
    // Web-specific accessibility
    ariaLabel?: string;
    ariaDescribedBy?: string;
    ariaExpanded?: boolean;
    ariaPressed?: boolean;
    
    // Form integration
    form?: string;
    formAction?: string;
    formMethod?: 'get' | 'post';
    formEncType?: string;
    formNoValidate?: boolean;
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}

export class WebButton extends BaseButton {
    private elementRef: HTMLButtonElement | HTMLAnchorElement | null = null;

    // 🚨 WEB-SPECIFIC FEATURES (compile-time elimination)
    
    @featureGuard('webSpecific')
    private handleWebClick(event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) {
        // Web-specific click handling
        if (this.props.onWebClick) {
            this.props.onWebClick(event);
        }
        
        // Web navigation handling
        if (this.props.href && this.props.onNavigate) {
            event.preventDefault();
            this.props.onNavigate(this.props.href);
        }
        
        // Analytics tracking
        if (this.props.onAnalytics) {
            this.props.onAnalytics('click', {
                timestamp: new Date(),
                action: 'click',
                componentType: 'button',
                platform: 'web',
                buttonVariant: this.props.variant,
                buttonSize: this.props.size,
                href: this.props.href,
                target: this.props.target
            });
        }
    }
    
    @featureGuard('webNavigation')
    private handleNavigation() {
        // Web-specific navigation logic
        if (this.props.href && !this.props.onNavigate) {
            // Default navigation behavior
            if (this.props.target === '_blank') {
                window.open(this.props.href, '_blank');
            } else {
                window.location.href = this.props.href;
            }
        }
    }
    
    @featureGuard('publicAPI')
    private createWebPublicAPI() {
        return {
            focus: () => this.elementRef?.focus(),
            blur: () => this.elementRef?.blur(),
            click: () => this.elementRef?.click(),
            getElement: () => this.elementRef,
            setLoading: (loading: boolean) => this.setLoading(loading),
            getState: () => this.state,
            getProps: () => this.props,
            setDisabled: (disabled: boolean) => {
                // Update disabled state
                if (this.elementRef) {
                    (this.elementRef as HTMLButtonElement).disabled = disabled;
                }
            }
        };
    }
    
    // 🎯 PLATFORM-SPECIFIC IMPLEMENTATION
    protected renderPlatformButton(): React.ReactNode {
        const {
            children,
            disabled,
            testId,
            id,
            className,
            type = 'button',
            href,
            target,
            rel,
            download,
            ariaLabel,
            ariaDescribedBy,
            ariaExpanded,
            ariaPressed,
            form,
            formAction,
            formMethod,
            formEncType,
            formNoValidate,
            accessible,
            accessibilityLabel,
            accessibilityHint,
            accessibilityRole
        } = this.props as IWebButtonProps;
        
        const buttonClasses = this.getButtonClasses();
        const buttonStyles = this.getButtonStyles();
        
        // Web accessibility props
        const accessibilityProps = {
            'aria-label': ariaLabel || accessibilityLabel,
            'aria-describedby': ariaDescribedBy,
            'aria-expanded': ariaExpanded,
            'aria-pressed': ariaPressed,
            'aria-disabled': disabled,
            'aria-busy': this.state.isLoading,
            role: accessibilityRole || 'button'
        };
        
        // Render as link if href is provided
        if (href) {
            return (
                <a
                    ref={(ref) => { this.elementRef = ref; this.setElementRef(ref); }}
                    href={disabled ? undefined : href}
                    target={target}
                    rel={rel}
                    download={download}
                    className={`${buttonClasses} ${className || ''}`}
                    style={buttonStyles}
                    onClick={this.handleWebClick}
                    data-testid={testId}
                    id={id}
                    {...accessibilityProps}
                >
                    {this.renderContent()}
                </a>
            );
        }
        
        // Render as button
        return (
            <button
                ref={(ref) => { this.elementRef = ref; this.setElementRef(ref); }}
                type={type}
                disabled={disabled || this.state.isLoading}
                className={`${buttonClasses} ${className || ''}`}
                style={buttonStyles}
                onClick={this.handleWebClick}
                onFocus={this.handleFocusIn}
                onBlur={this.handleFocusOut}
                onMouseEnter={this.handleHoverIn}
                onMouseLeave={this.handleHoverOut}
                data-testid={testId}
                id={id}
                form={form}
                formAction={formAction}
                formMethod={formMethod}
                formEncType={formEncType}
                formNoValidate={formNoValidate}
                {...accessibilityProps}
            >
                {this.renderContent()}
            </button>
        );
    }
}

export default WebButton;
