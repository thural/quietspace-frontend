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

// Badge atom - newly implemented - explicit exports to avoid conflicts
export { default as Badge } from './Badge';
export type {
    IBadgeProps,
    IBadgeStyleConfig,
    IBadgeState,
    BadgeVariant,
    BadgeShape,
    BadgePosition
} from './Badge';

// Form atom - newly implemented
export { default as Form } from './Form';
export type {
    IFormProps,
    IFormStyleConfig,
    IFormState,
    IFormField,
    IFormValidation,
    IFormSubmission,
    IFormLayout
} from './Form';

// Avatar atom - moved from molecules
export { default as Avatar } from './Avatar-moved';
export type {
    IAvatarProps,
    IAvatarStyleConfig,
    IAvatarState,
    AvatarShape
} from './Avatar-moved';

// Button atom - moved from molecules
export { default as Button } from './Button-moved';
export type {
    IButtonProps,
    IButtonStyleConfig,
    IButtonState,
    ButtonVariant
} from './Button-moved';

// Checkbox atom - moved from molecules
export { default as Checkbox } from './Checkbox-moved';
export type {
    ICheckboxProps,
    ICheckboxStyleConfig,
    ICheckboxState,
    CheckboxVariant
} from './Checkbox-moved';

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
