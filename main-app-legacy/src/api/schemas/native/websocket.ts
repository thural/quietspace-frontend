import { Frame } from "stompjs";

export type Headers = Record<string, string>;

export enum SocketEventType {
    JOIN_CHAT = "JOIN_CHAT",
    LEAVE_CHAT = "LEAVE_CHAT",
    DELETE_MESSAGE = "DELETE_MESSAGE",
    SEEN_MESSAGE = "SEEN_MESSAGE",
    CHAT_CREATED = "CHAT_CREATED",
    ERROR = "ERROR",
}

export type ConnectCallback = (frame?: Frame) => void | Promise<void>;
export type ErrorCallback = (error: Frame | string) => void | Promise<void>;
export type SubscribeCallback = (message: Frame) => void | Promise<void>;
export type CloseCallback = () => void | Promise<void>;
export type DisconnectCallback = () => void | Promise<void>;

export interface StompClientProps {
    onConnect?: ConnectCallback;
    onSubscribe?: SubscribeCallback;
    onError?: ErrorCallback;
    onDisconnect?: DisconnectCallback;
}

export interface WebSocketConfig {
    url: string;
    protocols?: string | string[];
}
