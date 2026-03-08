/**
 * Linux Button Component
 * 
 * React Native Linux implementation for Linux desktop platform.
 * Extends BaseButton with Linux-specific features and native integrations.
 */

import React from 'react';
import { Button as RNButton, View } from 'react-native';
import BaseButton, { IBaseButtonProps } from './BaseButton.shared';
import { featureGuard } from '@/shared/decorators/featureGuard';

// 🎯 LINUX-SPECIFIC INTERFACE
export interface ILinuxButtonProps extends IBaseButtonProps {
    // Linux-specific props
    nativeAccelerator?: string;
    tooltip?: string;
    systemCommand?: string;
    
    // Linux-specific features
    onLinuxClick?: (event: any) => void;
    onSystemEvent?: (event: any) => void;
    onAccelerator?: (accelerator: string) => void;
    
    // Linux-specific styling
    linuxStyle?: 'default' | 'gtk' | 'qt' | 'gnome' | 'kde';
    accentColor?: string;
    themeVariant?: 'light' | 'dark' | 'auto';
    
    // Linux-specific accessibility
    atk?: boolean; // Assistive Technology Kit
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}

export class LinuxButton extends BaseButton {
    private elementRef: any = null;
    private acceleratorRef: string | null = null;

    // 🚨 LINUX-SPECIFIC FEATURES (compile-time elimination)
    
    @featureGuard('linuxSpecific')
    private handleLinuxClick(event: any) {
        // Linux-specific click handling
        if (this.props.onLinuxClick) {
            this.props.onLinuxClick(event);
        }
        
        // System command handling
        if (this.props.systemCommand) {
            this.executeSystemCommand(this.props.systemCommand);
        }
        
        // Analytics tracking
        if (this.props.onAnalytics) {
            this.props.onAnalytics('click', {
                timestamp: new Date(),
                action: 'click',
                componentType: 'button',
                platform: 'linux',
                buttonVariant: this.props.variant,
                buttonSize: this.props.size,
                systemCommand: this.props.systemCommand,
                accelerator: this.props.nativeAccelerator
            });
        }
    }
    
    @featureGuard('nativeAccelerator')
    private registerNativeAccelerator(accelerator: string) {
        // Register Linux native accelerator
        if (accelerator && !this.acceleratorRef) {
            this.acceleratorRef = accelerator;
            // Linux-specific accelerator registration
            // This would integrate with GTK/Qt for keyboard shortcuts
            console.log(`Registering Linux accelerator: ${accelerator}`);
        }
    }
    
    @featureGuard('systemIntegration')
    private executeSystemCommand(command: string) {
        // Linux system integration
        switch (command) {
            case 'minimize':
                // Minimize window
                break;
            case 'maximize':
                // Maximize window
                break;
            case 'close':
                // Close window
                break;
            case 'refresh':
                // Refresh content
                break;
            case 'fullscreen':
                // Toggle fullscreen
                break;
            case 'terminal':
                // Open terminal
                break;
            default:
                // Custom command
                break;
        }
    }
    
    @featureGuard('publicAPI')
    private createLinuxPublicAPI() {
        return {
            focus: () => this.elementRef?.focus(),
            blur: () => this.elementRef?.blur(),
            click: () => this.elementRef?.click(),
            getElement: () => this.elementRef,
            setLoading: (loading: boolean) => this.setLoading(loading),
            getState: () => this.state,
            getProps: () => this.props,
            setAccelerator: (accelerator: string) => this.registerNativeAccelerator(accelerator),
            executeCommand: (command: string) => this.executeSystemCommand(command),
            setTooltip: (tooltip: string) => {
                // Linux tooltip implementation
                if (this.elementRef) {
                    this.elementRef.tooltip = tooltip;
                }
            },
            setThemeVariant: (variant: string) => {
                // Linux theme variant
                if (this.elementRef) {
                    this.elementRef.themeVariant = variant;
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
            nativeAccelerator,
            tooltip,
            systemCommand,
            linuxStyle = 'default',
            accentColor,
            themeVariant,
            atk,
            accessible,
            accessibilityLabel,
            accessibilityHint,
            accessibilityRole
        } = this.props as ILinuxButtonProps;
        
        const buttonStyles = this.getButtonStyles();
        
        // Linux-specific styling
        const linuxStyles = {
            ...buttonStyles,
            // Linux GTK design system
            ...(linuxStyle === 'gtk' && {
                backgroundColor: accentColor || '#2E7D32',
                borderRadius: '4px',
                borderWidth: 1,
                borderColor: '#1B5E20',
                borderStyle: 'solid'
            }),
            ...(linuxStyle === 'qt' && {
                backgroundColor: accentColor || '#1976D2',
                borderRadius: '2px',
                borderWidth: 0,
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)'
            }),
            ...(linuxStyle === 'gnome' && {
                backgroundColor: accentColor || '#3584E4',
                borderRadius: '6px',
                borderWidth: 0,
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }),
            ...(linuxStyle === 'kde' && {
                backgroundColor: accentColor || '#3DAEE9',
                borderRadius: '3px',
                borderWidth: 1,
                borderColor: '#2C8CC8',
                borderStyle: 'solid'
            }),
            ...(themeVariant && {
                backgroundColor: themeVariant === 'dark' ? '#424242' : '#FFFFFF',
                color: themeVariant === 'dark' ? '#FFFFFF' : '#000000'
            })
        };
        
        // Linux accessibility props
        const accessibilityProps = {
            accessible: accessible !== false,
            accessibilityLabel: accessibilityLabel,
            accessibilityHint: accessibilityHint,
            accessibilityRole: accessibilityRole || 'button'
        };
        
        return (
            <View style={{ position: 'relative' }}>
                <RNButton
                    ref={(ref) => { 
                        this.elementRef = ref; 
                        this.setElementRef(ref);
                        
                        // Register accelerator if provided
                        if (nativeAccelerator) {
                            this.registerNativeAccelerator(nativeAccelerator);
                        }
                    }}
                    title={tooltip}
                    disabled={disabled || this.state.isLoading}
                    style={linuxStyles}
                    onPress={this.handleLinuxClick}
                    testID={testId}
                    nativeID={id}
                    {...accessibilityProps}
                >
                    {this.renderContent()}
                </RNButton>
                
                {/* Linux-specific tooltip */}
                {tooltip && (
                    <View style={{
                        position: 'absolute',
                        bottom: -30,
                        left: 0,
                        right: 0,
                        alignItems: 'center',
                        backgroundColor: '#333',
                        padding: 4,
                        borderRadius: 4,
                        opacity: 0.9
                    }}>
                        <span style={{ color: 'white', fontSize: 12 }}>{tooltip}</span>
                    </View>
                )}
            </View>
        );
    }
}

export default LinuxButton;
