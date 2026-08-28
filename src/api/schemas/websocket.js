import {z} from "zod";
import {Frame} from "stompjs";

export const SocketEventType = Object.freeze({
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
});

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

/**
 * @typedef {z.infer<typeof SocketEventTypeSchema>} SocketEventType
 * @typedef {z.infer<typeof StompMessageSchema>} StompMessage
 * @typedef {z.infer<typeof BaseEventSchema>} BaseEvent
 * @typedef {Record<string, string>} Headers
 * @typedef {(frame?: Frame) => void | Promise<void>} ConnectCallback
 * @typedef {(error: Frame | string) => void | Promise<void>} ErrorCallback
 * @typedef {(message: Frame) => void | Promise<void>} SubscribeCallback
 * @typedef {() => void | Promise<void>} CloseCallback
 * @typedef {() => void | Promise<void>} DisconnectCallback
 */

/**
 * @typedef {Object} StompHeaders
 * @property {string} login
 * @property {string} passcode
 * @property {string} [host]
 * @property {string} [Authorization]
 */

/**
 * @typedef {Object} StompClientProps
 * @property {ConnectCallback} [onConnect]
 * @property {SubscribeCallback} [onSubscribe]
 * @property {ErrorCallback} [onError]
 * @property {DisconnectCallback} [onDisconnect]
 */

/**
 * @typedef {Object} WebSocketConfig
 * @property {string} url
 * @property {string | string[]} [protocols]
 */
