/**
 * Chat Headline Component Interfaces
 * 
 * Defines TypeScript interfaces for ChatHeadline component
 * following enterprise architecture patterns with comprehensive type safety.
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
 * @property {string} [testId] - Test ID for testing
 */
export interface IChatHeadlineProps {
    userId: string;
    recipientName: string;
    handleDeleteChat?: ConsumerFn;
    showMenu?: boolean;
    showAvatar?: boolean;
    showOnlineStatus?: boolean;
    subtitle?: string;
    onAvatarClick?: () => void;
    onTitleClick?: () => void;
    testId?: string;
    // Container props
    isOnline?: boolean;
    isMenuOpen?: boolean;
    isLoading?: boolean;
    onClearLoading?: () => void;
}

/**
 * Chat headline state interface
 * 
 * @interface IChatHeadlineState
 * @property {boolean} isOnline - Online status of the user
 * @property {boolean} isMenuOpen - Whether the chat menu is open
 * @property {boolean} isLoading - Loading state
 */
export interface IChatHeadlineState {
    isOnline: boolean;
    isMenuOpen: boolean;
    isLoading: boolean;
}
