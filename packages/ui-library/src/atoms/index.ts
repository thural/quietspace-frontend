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

// Other atoms will be added as they are migrated
export * from './CenterContainer';
export * from './FlexContainer';
export * from './Avatar';
export * from './Image';
export * from './Skeleton';
export * from './Button';
export * from './Switch';
export * from './PinInput';
export * from './Progress';
export * from './FileInput';
export * from './CheckBox';
export * from './CheckboxComponent';
export * from './SwitchStyled';
export * from './EnterpriseInput';
export { Input, type IInputProps, type IInputState, type InputVariant } from './Input';

// Loading components - fix export conflicts by being explicit
export {
    Loader,
    type ILoaderProps
} from './Loader';
export {
    LoadingOverlay,
    type ILoadingOverlayProps
} from './LoadingOverlay';

// Consolidated components - use refactored implementations
// Modal component is not available yet
// export { Modal, type IModalProps, type IModalState, type IModalAction, type ModalSize, type ModalPosition, type ModalAnimationState } from './Modal';
