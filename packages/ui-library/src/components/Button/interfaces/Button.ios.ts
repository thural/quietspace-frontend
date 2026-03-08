/**
 * iOS Button Interface
 * 
 * iOS-specific button interface extending the shared base interface.
 */

import { IBaseButtonProps } from '../BaseButton.shared';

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
