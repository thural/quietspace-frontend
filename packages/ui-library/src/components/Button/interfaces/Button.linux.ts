/**
 * Linux Button Interface
 * 
 * Linux-specific button interface extending the shared base interface.
 */

import { IBaseButtonProps } from '../BaseButton.shared';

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
