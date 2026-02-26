/**
 * Chat Components Export
 * 
 * Clean barrel export for all chat components following
 * decoupled architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main Container
export { default as ChatContainer } from './ChatContainer';
export type { IChatContainerProps, IChatContainerState, IChatData, IChatMetrics, IPerformanceSummary } from './ChatContainer/interfaces/IChatContainer';

// Chat Components
export { default as ChatCard } from './ChatCard';
export type { IChatCardProps, IChatCardState, IChatCardData } from './ChatCard/interfaces/IChatCard';

export { default as ChatSidebar } from './ChatSidebar';
export type { IChatSidebarProps, IChatSidebarState, IChatSidebarData } from './ChatSidebar/interfaces/IChatSidebar';

export { default as MessageList } from './MessageList';
export type { IMessageListProps, IMessageListState, IMessageData, IInfiniteScrollProps } from './MessageList/interfaces/IMessageList';

export { default as MessageInput } from './MessageInput';
export { default as MessageInputContainer } from './MessageInput/MessageInputContainer';
export type { IMessageInputProps } from './MessageInput';
export type { IMessageInputContainerProps, IMessageInputContainerState } from './MessageInput/MessageInputContainer';
export type { IMessageAttachment } from './MessageInput/interfaces/IMessageInput';

export { default as MessageBox } from './MessageBox';
export { default as ChatPanel } from './ChatPanel';
export { default as ChatHeadline } from './ChatHeadline';

// Re-export common interfaces
export type { ISharedComponentProps } from "@/interfaces/ISharedComponents";
