/**
 * iOS Button Component
 * 
 * React Native iOS implementation for iOS mobile platform.
 * Extends BaseButton with iOS-specific features and native integrations.
 */

import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';
import BaseButton, { IBaseButtonProps } from './BaseButton.shared';
import { featureGuard } from '@/shared/decorators/featureGuard';

// 🎯 IOS-SPECIFIC INTERFACE
export interface IIOSButtonProps extends IBaseButtonProps {
    // iOS-specific props
    onPress?: () => void;
    onLongPress?: () => void;
    delayPressIn?: number;
    delayPressOut?: number;
    delayLongPress?: number;
    
    // iOS-specific features
    onIOSPress?: (event: any) => void;
    hapticFeedback?: boolean;
    hapticType?: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error';
    
    // iOS-specific styling
    iosStyle?: 'default' | 'primary' | 'secondary' | 'destructive' | 'plain';
    cornerRadius?: number;
    shadowOpacity?: number;
    shadowRadius?: number;
    shadowOffset?: { width: number; height: number };
    
    // iOS-specific accessibility
    accessibilityTraits?: string;
    accessibilityComponentType?: string;
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}

export class IOSButton extends BaseButton {
    private elementRef: any = null;

    // 🚨 IOS-SPECIFIC FEATURES (compile-time elimination)
    
    @featureGuard('iosSpecific')
    private handleIOSPress(event: any) {
        // iOS-specific press handling
        if (this.props.onIOSPress) {
            this.props.onIOSPress(event);
        }
        
        // Haptic feedback
        if (this.props.hapticFeedback) {
            this.triggerHapticFeedback();
        }
        
        // Analytics tracking
        if (this.props.onAnalytics) {
            this.props.onAnalytics('press', {
                timestamp: new Date(),
                action: 'press',
                componentType: 'button',
                platform: 'ios',
                buttonVariant: this.props.variant,
                buttonSize: this.props.size,
                hapticFeedback: this.props.hapticFeedback,
                hapticType: this.props.hapticType
            });
        }
    }
    
    @featureGuard('hapticFeedback')
    private triggerHapticFeedback() {
        // iOS haptic feedback implementation
        // This would integrate with iOS HapticFeedback API
        const hapticType = this.props.hapticType || 'light';
        
        // Simulate haptic feedback (in real implementation, would use React Native Haptics)
        console.log(`Triggering iOS haptic feedback: ${hapticType}`);
        
        // Real implementation would be:
        // import { Haptics } from 'expo-haptics';
        // switch (hapticType) {
        //     case 'light': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Light); break;
        //     case 'medium': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Medium); break;
        //     case 'heavy': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Heavy); break;
        //     case 'success': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); break;
        //     case 'warning': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); break;
        //     case 'error': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); break;
        // }
    }
    
    @featureGuard('publicAPI')
    private createIOSPublicAPI() {
        return {
            focus: () => this.elementRef?.focus(),
            blur: () => this.elementRef?.blur(),
            press: () => this.handleIOSPress({}),
            getElement: () => this.elementRef,
            setLoading: (loading: boolean) => this.setLoading(loading),
            getState: () => this.state,
            getProps: () => this.props,
            triggerHaptic: (type?: string) => this.triggerHapticFeedback(),
            setHapticType: (type: string) => {
                // Update haptic type
                (this.props as any).hapticType = type;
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
            onPress,
            onLongPress,
            delayPressIn,
            delayPressOut,
            delayLongPress,
            iosStyle = 'default',
            cornerRadius,
            shadowOpacity,
            shadowRadius,
            shadowOffset,
            accessibilityTraits,
            accessibilityComponentType,
            accessible,
            accessibilityLabel,
            accessibilityHint,
            accessibilityRole
        } = this.props as IIOSButtonProps;
        
        const buttonStyles = this.getButtonStyles();
        
        // iOS-specific styling
        const iosStyles = {
            ...buttonStyles,
            // iOS Human Interface Guidelines
            ...(iosStyle === 'primary' && {
                backgroundColor: '#007AFF',
                borderRadius: cornerRadius || 8,
                shadowColor: '#000',
                shadowOffset: shadowOffset || { width: 0, height: 2 },
                shadowOpacity: shadowOpacity || 0.1,
                shadowRadius: shadowRadius || 4,
                elevation: 2
            }),
            ...(iosStyle === 'secondary' && {
                backgroundColor: '#F2F2F7',
                borderRadius: cornerRadius || 8,
                borderWidth: 1,
                borderColor: '#D1D1D6',
                borderStyle: 'solid'
            }),
            ...(iosStyle === 'destructive' && {
                backgroundColor: '#FF3B30',
                borderRadius: cornerRadius || 8
            }),
            ...(iosStyle === 'plain' && {
                backgroundColor: 'transparent',
                borderRadius: cornerRadius || 4
            }),
            borderRadius: cornerRadius || buttonStyles.borderRadius
        };
        
        // iOS accessibility props
        const accessibilityProps = {
            accessible: accessible !== false,
            accessibilityLabel: accessibilityLabel,
            accessibilityHint: accessibilityHint,
            accessibilityRole: accessibilityRole || 'button',
            accessibilityTraits: accessibilityTraits,
            accessibilityComponentType: accessibilityComponentType
        };
        
        return (
            <TouchableOpacity
                ref={(ref) => { 
                    this.elementRef = ref; 
                    this.setElementRef(ref);
                }}
                style={iosStyles}
                onPress={this.handleIOSPress}
                onLongPress={onLongPress}
                delayPressIn={delayPressIn}
                delayPressOut={delayPressOut}
                delayLongPress={delayLongPress}
                disabled={disabled || this.state.isLoading}
                testID={testId}
                nativeID={id}
                {...accessibilityProps}
            >
                {this.renderContent()}
            </TouchableOpacity>
        );
    }
    
    // Override renderContent for iOS-specific loading indicator
    protected renderContent(): React.ReactNode {
        const { children, loading } = this.props;
        
        if (loading) {
            return (
                <View style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    padding: 8
                }}>
                    <ActivityIndicator 
                        size="small" 
                        color="#007AFF" 
                        style={{ marginRight: 8 }}
                    />
                    {children && (
                        <Text style={{ fontSize: 16, fontWeight: '600' }}>
                            {children}
                        </Text>
                    )}
                </View>
            );
        }
        
        return (
            <Text style={{ 
                fontSize: 16, 
                fontWeight: '600', 
                textAlign: 'center',
                color: this.props.variant === 'primary' ? '#FFFFFF' : '#007AFF'
            }}>
                {children}
            </Text>
        );
    }
}

export default IOSButton;
