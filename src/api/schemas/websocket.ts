import { z } from "zod";
import { Frame } from "stompjs";

export const SocketEventType = {
    CONNECT: "CONNECT",
    DISCONNECT: "DISCONNECT",
    DELETE_MESSAGE: "DELETE_MESSAGE",
    SEEN_MESSAGE: "SEEN_MESSAGE",
    SEEN_NOTIFICATION: "SEEN_NOTIFICATION",
    JOINED_CHAT: "JOINED_CHAT",
    LEFT_CHAT: "LEFT_CHAT",
    EXCEPTION: "EXCEPTION",
    ERROR: "ERROR",
    RECONNECT: "RECONNECT"
} as const;

export const SocketEventTypeSchema = z.enum(SocketEventType);

export const StompMessageSchema = z.object({
    headers: z.record(z.string(), z.string()),
    body: z.string(),
});

export const BaseEventSchema = z.object({
    message: z.string().optional(),
    eventBody: z.record(z.string(), z.unknown()).optional(),
    type: SocketEventTypeSchema
});

export type SocketEventType = z.infer<typeof SocketEventTypeSchema>;
export type StompMessage = z.infer<typeof StompMessageSchema>;
export type BaseEvent = z.infer<typeof BaseEventSchema>;

export type Headers = Record<string, string>;

export interface StompHeaders {
    login: string;
    passcode: string;
    host?: string | undefined;
    Authorization?: string;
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
