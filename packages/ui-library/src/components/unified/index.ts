/**
 * Unified Components Index
 * 
 * Exports the new consolidated components that eliminate DRY violations
 * and provide consistent enterprise-grade implementations.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

// Unified Avatar Component
export { Avatar, type IAvatarProps, type ComponentSize, type AvatarVariant } from '../Avatar';

// Unified Loader Component
export { Loader, type ILoaderProps, type LoaderVariant, type LoaderType, type BorderWidth, type LoaderColor } from '../Loader';

// Unified Button Component
export { Button, type IButtonProps, type ButtonVariant, type ButtonType } from '../Button';

// Shared utilities for component defaults
export {
    createAvatarDefaults,
    createLoaderDefaults,
    createButtonDefaults,
    createProgressDefaults,
    createBaseDefaults,
    SIZE_MAP,
    BORDER_WIDTH_MAP,
    COLOR_MAP
} from '../../utils/ComponentDefaults';

// Shared event handlers
export {
    createClickHandler,
    createChangeHandler,
    createFocusHandlers,
    createKeyboardHandler,
    createSubmitHandler,
    createHoverHandlers,
    createInteractiveHandlers
} from '../../utils/EventHandlers';

// Deprecated components for backward compatibility
export {
    DeprecatedAtomsAvatar,
    DeprecatedDisplayAvatar
} from '../Avatar/deprecated';

// Re-export deprecated button components
export {
    DeprecatedCustomButton,
    DeprecatedDarkButton,
    DeprecatedGradientButton,
    DeprecatedLightButton,
    DeprecatedOutlineButton
} from '../Button/deprecated';
