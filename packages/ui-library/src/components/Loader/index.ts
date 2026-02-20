/**
 * Loader Component Barrel Exports
 * 
 * Provides clean exports for the unified Loader component
 * and related utilities.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

// Main unified Loader component
export { default as Loader } from './Loader';

// Interfaces and types
export type { 
    ILoaderProps, 
    ILoaderState, 
    ComponentSize, 
    LoaderVariant, 
    LoaderType, 
    BorderWidth, 
    LoaderColor 
} from './interfaces';

// Styles utilities
export { 
    createLoaderContainerStyles, 
    createSpinnerStyles,
    getLoaderSize,
    getBorderWidth,
    getLoaderColor,
    LOADER_SIZE_MAP,
    BORDER_WIDTH_MAP,
    COLOR_MAP
} from './styles';
