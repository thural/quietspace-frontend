/**
 * Windows Button Interface
 * 
 * Windows-specific button interface extending the shared base interface.
 */

import { IBaseButtonProps } from '../BaseButton.shared';

// 🎯 WINDOWS-SPECIFIC INTERFACE
export interface IWindowsButtonProps extends IBaseButtonProps {
    // Windows-specific props
    nativeAccelerator?: string;
    tooltip?: string;
    systemCommand?: string;
    
    // Windows-specific features
    onWindowsClick?: (event: any) => void;
    onSystemEvent?: (event: any) => void;
    onAccelerator?: (accelerator: string) => void;
    
    // Windows-specific styling
    windowsStyle?: 'default' | 'win32' | 'fluent' | 'mica';
    accentColor?: string;
    
    // Windows-specific accessibility
    uiAutomation?: boolean;
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}
