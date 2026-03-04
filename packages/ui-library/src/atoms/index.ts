/**
 * Atoms - Basic building blocks
 */

// Test component
export * from './TestComponent';

// Layout atoms - properly migrated
export * from './Container';
export * from './BoxStyled';
export * from './Grid';

// Typography atoms - properly migrated
export * from './Text';
export * from './Title';

// Consolidated components - use unified implementations
export * from './Badge';
export { Input, type IInputProps, type IInputState } from './Input';
export { default as Button, type IButtonProps, type IButtonState } from './Button';

// New atomic components for LoadingButton refactoring
export { LoadingSpinner, type ILoadingSpinnerProps } from './LoadingSpinner';
export { StatusIndicator, type IStatusIndicatorProps } from './StatusIndicator';

// Switch components - use unified implementation
export { SwitchUnified as Switch } from './Switch/SwitchUnified';
export type { ISwitchUnifiedProps } from './Switch/interfaces';

// Calendar components - use unified implementation
export { CalendarHeaderUnified as CalendarHeader } from './calendar/CalendarHeaderUnified';
export type { ICalendarHeaderUnifiedProps } from './calendar/interfaces/CalendarHeaderUnified';

// Sliders & Range Inputs
export * from './Sliders';

// Other atoms will be added as they are migrated
export * from './CenterContainer';
export * from './FlexContainer';
export * from './Image';
export * from './Skeleton';
export * from './PinInput';
export * from './Progress';
export * from './FileInput';
export * from './CheckBox';
export * from './ErrorDisplay';
export * from './ErrorContainer';
export * from './ErrorMessage';

// Loading components - fix export conflicts by being explicit
export {
    Loader,
    type ILoaderProps
} from './Loader';
export {
    LoadingOverlay,
    type ILoadingOverlayProps
} from './LoadingOverlay';

export {
    Modal,
    type IModalProps
} from './Modal';

// Legacy LoadingButton - DEPRECATED: Use LoadingButton from molecules instead
export { default as LoadingButtonLegacy } from './Button/LoadingButton';
export type { ILoadingButtonProps as ILoadingButtonLegacyProps } from './Button/LoadingButton';
