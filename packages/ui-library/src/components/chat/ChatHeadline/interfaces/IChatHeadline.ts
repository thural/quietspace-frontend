import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";

/**
 * Consumer function type
 */
export type ConsumerFn = () => void;

/**
 * Props for ChatHeadline component
 * 
 * @interface IChatHeadlineProps
 * @property {string} userId - The ID of the user whose avatar will be displayed
 * @property {string} recipientName - The name of the chat recipient
 * @property {ConsumerFn} [handleDeleteChat] - Function to handle chat deletion
 * @property {boolean} [showMenu] - Whether to show the chat menu
 * @property {boolean} [showAvatar] - Whether to show the user avatar
 * @property {boolean} [showOnlineStatus] - Whether to show online status
 * @property {string} [subtitle] - Optional subtitle to display
 * @property {() => void} [onAvatarClick] - Function to handle avatar click
 * @property {() => void} [onTitleClick] - Function to handle title click
 */
export interface IChatHeadlineProps extends ISharedComponentProps {
    userId: string;
    recipientName: string;
    handleDeleteChat?: ConsumerFn;
    showMenu?: boolean;
    showAvatar?: boolean;
    showOnlineStatus?: boolean;
    subtitle?: string;
    onAvatarClick?: () => void;
    onTitleClick?: () => void;
}

/**
 * Chat headline state interface
 * 
 * @interface IChatHeadlineState
 * @property {boolean} isOnline - Online status of the user
 * @property {boolean} isMenuOpen - Whether the chat menu is open
 * @property {boolean} isLoading - Loading state
 */
export interface IChatHeadlineState extends IBaseComponentState {
    isOnline: boolean;
    isMenuOpen: boolean;
    isLoading: boolean;
}
