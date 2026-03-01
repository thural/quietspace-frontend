/**
 * Loader Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Loader component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Loader';

// Interface exports
export type {
  ILoaderProps,
  ILoaderStyleConfig,
  ILoaderState,
  LoaderVariant
} from './interfaces';

// Style exports
export {
  createLoaderStyles,
  createResponsiveStyles,
  createLoaderAnimations
} from './styles';
