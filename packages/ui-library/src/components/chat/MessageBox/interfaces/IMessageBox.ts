import { ISharedComponentProps } from "@/interfaces/ISharedComponents";
import { IBaseComponentState } from "../../base/BaseClassComponent";

/**
 * Message data interface
 */
export interface IMessageData {
    id: string;
    text: string;
    senderId: string;
    createDate: Date | string;
    isSeen?: boolean;
    type?: 'text' | 'image' | 'file' | 'system';
    attachments?: Array<{
        type: string;
        url: string;
        name: string;
        size?: number;
    }>;
    metadata?: Record<string, any>;
}

/**
 * User data interface
 */
export interface IUserData {
    id: string;
    username: string;
    avatar?: string;
    isOnline?: boolean;
}

/**
 * Props for MessageBox component
 * 
 * @interface IMessageBoxProps
 * @property {IMessageData} message - The message data to display
 * @property {IUserData} [currentUser] - Current user data
 * @property {boolean} [showDelete] - Whether to show delete option
 * @property {boolean} [showTimestamp] - Whether to show timestamp
 * @property {boolean} [showAvatar] - Whether to show avatar
 * @property {boolean} [showStatus] - Whether to show message status
 * @property {(messageId: string) => void} [onDelete] - Delete message handler
 * @property {(messageId: string) => void} [onMarkAsRead] - Mark as read handler
 * @property {(messageId: string) => void} [onClick] - Message click handler
 * @property {string} [className] - Additional CSS classes
 * @property {React.CSSProperties} [style] - Custom styles
 * @property {string} [testId] - Test ID for testing
 */
export interface IMessageBoxProps {
    message: IMessageData;
    currentUser?: IUserData;
    showDelete?: boolean;
    showTimestamp?: boolean;
    showAvatar?: boolean;
    showStatus?: boolean;
    onDelete?: (messageId: string) => void;
    onMarkAsRead?: (messageId: string) => void;
    onClick?: (messageId: string) => void;
    className?: string;
    style?: React.CSSProperties;
    testId?: string;
    // Container props
    isHovering?: boolean;
    isDeleting?: boolean;
    isMarkingRead?: boolean;
    userData?: IUserData | null;
    isOwnMessage?: boolean;
    messageStatus?: 'sent' | 'delivered' | 'read';
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    onClearLoading?: () => void;
    onClearError?: () => void;
}

/**
 * Message box state interface
 * 
 * @interface IMessageBoxState
 * @property {boolean} isHovering - Hover state
 * @property {boolean} isDeleting - Deletion in progress
 * @property {boolean} isMarkingRead - Mark as read in progress
 * @property {IUserData | null} userData - User data for the message
 * @property {boolean} isOwnMessage - Whether message belongs to current user
 * @property {string} messageStatus - Message status (sent, delivered, read)
 */
export interface IMessageBoxState extends IBaseComponentState {
    isHovering: boolean;
    isDeleting: boolean;
    isMarkingRead: boolean;
    userData: IUserData | null;
    isOwnMessage: boolean;
    messageStatus: 'sent' | 'delivered' | 'read';
}
