/**
 * Loader Component Index
 * 
 * Clean public API exports for the Loader component.
 * Exports component, interfaces, and styles separately.
 */

// Component export
export { Loader } from './Loader';

// Interface exports
export type { ILoaderProps } from './interfaces';

// Style exports
export {
    spinKeyframes,
    createLoaderContainerStyles,
    createSpinnerStyles,
    getSize,
    getBorderWidthUtil,
    getSpinnerColor
} from './styles';
