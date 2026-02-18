import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";

/**
 * Message attachment interface
 */
export interface IMessageAttachment {
    id: string;
    type: 'image' | 'file' | 'video' | 'audio';
    url: string;
    name: string;
    size?: number;
    mimeType?: string;
}

/**
 * Props for MessageInput component
 * 
 * @interface IMessageInputProps
 * @property {string} [placeholder] - Input placeholder text
 * @property {boolean} [disabled] - Whether input is disabled
 * @property {boolean} [showSendButton] - Whether to show send button
 * @property {boolean} [showAttachButton] - Whether to show attachment button
 * @property {(message: string, attachments: IMessageAttachment[]) => Promise<void>} [onSend] - Send message handler
 * @property {(attachments: IMessageAttachment[]) => void} [onAttachmentsChange] - Attachments change handler
 * @property {() => void} [onFocus] - Focus handler
 * @property {() => void} [onBlur] - Blur handler
 * @property {(text: string) => void} [onTextChange] - Text change handler
 * @property {boolean} [multiline] - Whether to use multiline input
 * @property {number} [maxLength] - Maximum message length
 * @property {string} [defaultValue] - Default message text
 * @property {boolean} [showEmojiPicker] - Whether to show emoji picker
 * @property {boolean} [showCharacterCount] - Whether to show character count
 */
export interface IMessageInputProps extends ISharedComponentProps {
    placeholder?: string;
    disabled?: boolean;
    showSendButton?: boolean;
    showAttachButton?: boolean;
    onSend?: (message: string, attachments: IMessageAttachment[]) => Promise<void>;
    onAttachmentsChange?: (attachments: IMessageAttachment[]) => void;
    onFocus?: () => void;
    onBlur?: () => void;
    onTextChange?: (text: string) => void;
    multiline?: boolean;
    maxLength?: number;
    defaultValue?: string;
    showEmojiPicker?: boolean;
    showCharacterCount?: boolean;
}

/**
 * Message input state interface
 * 
 * @interface IMessageInputState
 * @property {string} message - Current message text
 * @property {IMessageAttachment[]} attachments - Current attachments
 * @property {boolean} isSending - Sending state
 * @property {boolean} isUploading - Upload state
 * @property {number} characterCount - Current character count
 * @property {boolean} showEmojiPicker - Emoji picker visibility
 * @property {Error | null} error - Error state
 */
export interface IMessageInputState extends IBaseComponentState {
    message: string;
    attachments: IMessageAttachment[];
    isSending: boolean;
    isUploading: boolean;
    characterCount: number;
    showEmojiPicker: boolean;
}
