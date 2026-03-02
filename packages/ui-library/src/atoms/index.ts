/**
 * Atoms - Basic building blocks
 */

// Test component
export * from './TestComponent';

// Layout atoms - properly migrated
export * from './Container';
export * from './BoxStyled';

// Typography atoms - properly migrated
export * from './Text';
export * from './Title';

// Consolidated components - use unified implementations
export * from './Badge';
export { Input, type IInputProps, type IInputState } from './Input';

// Other atoms will be added as they are migrated
export * from './CenterContainer';
export * from './FlexContainer';
export * from './Image';
export * from './Skeleton';
export * from './Switch';
export * from './PinInput';
export * from './Progress';
export * from './FileInput';
export * from './CheckBox';
export * from './CheckboxComponent';
export * from './SwitchStyled';
export * from './EnterpriseInput';

// Loading components - fix export conflicts by being explicit
export {
    Loader,
    type ILoaderProps
} from './Loader';
export {
    LoadingOverlay,
    type ILoadingOverlayProps
} from './LoadingOverlay';
