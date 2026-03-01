/**
 * Molecules - Combinations of atoms
 */

// ErrorAlert molecule
export { default as ErrorAlert } from './ErrorAlert';
export type {
    ErrorData,
    IErrorAlertProps,
    IErrorAlertStyleConfig,
    IErrorAlertState
} from './ErrorAlert';

// ErrorModal molecule
export { default as ErrorModal } from './ErrorModal';
export type {
    ModalErrorData,
    IErrorModalProps,
    IErrorModalStyleConfig,
    IErrorModalState
} from './ErrorModal';

// ErrorToast molecule
export { default as ErrorToast } from './ErrorToast';
export type {
    ToastErrorData,
    IErrorToastProps,
    IErrorToastStyleConfig,
    IErrorToastState
} from './ErrorToast';

// PostCard molecule
export { default as PostCard } from './PostCard';
export type {
    PostData,
    IPostCardProps,
    IPostCardStyleConfig,
    IPostCardState
} from './PostCard';

// InputBox molecule
export { default as InputBox, validationRules } from './InputBox';
export type {
    IInputBoxProps,
    IInputBoxStyleConfig,
    IInputBoxState,
    ValidationRule
} from './InputBox';

// Tabs molecule
export { default as Tabs } from './Tabs';
export type {
    ITabsProps,
    ITabsStyleConfig,
    ITabsState,
    TabItem
} from './Tabs';

// Button molecule
export { default as Button } from './Button';
export type {
    IButtonProps,
    IButtonStyleConfig,
    IButtonState,
    ButtonVariant
} from './Button';

// Avatar molecule
export { default as Avatar } from './Avatar';
export type {
    IAvatarProps,
    IAvatarStyleConfig,
    IAvatarState,
    AvatarShape
} from './Avatar';

// Card molecule
export { default as Card } from './Card';
export type {
    ICardProps,
    ICardStyleConfig,
    ICardState,
    CardVariant
} from './Card';

// Modal molecule
export { default as Modal } from './Modal';
export type {
    IModalProps,
    IModalStyleConfig,
    IModalState,
    ModalSize,
    ModalVariant
} from './Modal';

// Toast molecule
export { default as Toast } from './Toast';
export type {
    IToastProps,
    IToastStyleConfig,
    IToastState,
    ToastVariant,
    ToastPosition
} from './Toast';

// CommentCard molecule
export { default as CommentCard } from './CommentCard';
export type {
    CommentData,
    ICommentCardProps,
    ICommentCardStyleConfig,
    ICommentCardState
} from './CommentCard';

// Existing molecules
export * from './InputBoxStyled';
export * from './EmojiInput';
export * from './TextAreaStyled';
export * from './SearchInput';
export * from './SegmentedControl';
export * from './TextInputStyled';
