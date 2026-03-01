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

// Progress molecule
export { default as Progress } from './Progress';
export type {
    IProgressProps,
    IProgressStyleConfig,
    IProgressState,
    ProgressVariant,
    ProgressShape
} from './Progress';

// Loader molecule
export { default as Loader } from './Loader';
export type {
    ILoaderProps,
    ILoaderStyleConfig,
    ILoaderState,
    LoaderVariant
} from './Loader';

// Badge molecule
export { default as Badge } from './Badge';
export type {
    IBadgeProps,
    IBadgeStyleConfig,
    IBadgeState,
    BadgeVariant,
    BadgeShape
} from './Badge';

// Switch molecule
export { default as Switch } from './Switch';
export type {
    ISwitchProps,
    ISwitchStyleConfig,
    ISwitchState,
    SwitchVariant
} from './Switch';

// Checkbox molecule
export { default as Checkbox } from './Checkbox';
export type {
    ICheckboxProps,
    ICheckboxStyleConfig,
    ICheckboxState,
    CheckboxVariant
} from './Checkbox';

// Radio molecule
export { default as Radio } from './Radio';
export type {
    IRadioProps,
    IRadioStyleConfig,
    IRadioState,
    RadioVariant
} from './Radio';

// Dropdown molecule
export { default as Dropdown } from './Dropdown';
export type {
    IDropdownProps,
    IDropdownStyleConfig,
    IDropdownState,
    IDropdownOption,
    IDropdownGroup,
    DropdownVariant,
    DropdownPosition,
    DropdownTrigger
} from './Dropdown';

// Tooltip molecule
export { default as Tooltip } from './Tooltip';
export type {
    ITooltipProps,
    ITooltipStyleConfig,
    ITooltipState,
    TooltipVariant,
    TooltipPosition,
    TooltipTrigger
} from './Tooltip';

// Pagination molecule
export { default as Pagination } from './Pagination';
export type {
    IPaginationProps,
    IPaginationStyleConfig,
    IPaginationState,
    IPaginationItem,
    PaginationVariant,
    PaginationSize,
    PaginationItemType
} from './Pagination';

// Breadcrumb molecule
export { default as Breadcrumb } from './Breadcrumb';
export type {
    IBreadcrumbProps,
    IBreadcrumbStyleConfig,
    IBreadcrumbState,
    IBreadcrumbItem,
    BreadcrumbVariant,
    BreadcrumbSeparator
} from './Breadcrumb';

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
