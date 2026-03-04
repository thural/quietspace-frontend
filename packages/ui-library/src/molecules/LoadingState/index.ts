/**
 * Loading State Molecule
 * 
 * Enterprise-grade loading state component with consistent
 * loading indicator and message display.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

export { LoadingState } from './LoadingState';
export { default as LoadingStateComponent } from './LoadingState';
export type {
  ILoadingStateProps,
  LoadingStateVariant,
  LoadingStateSize,
  LoadingStatePosition,
  ILoadingStateConfig
} from './interfaces/LoadingState.types';

export {
  createLoadingStateStyles,
  createLoadingIndicatorStyles,
  createLoadingMessageStyles,
  createResponsiveLoadingStyles,
  createLoadingAnimationStyles
} from './styles/LoadingState.styles';
