import chatHandler from "../hook/chat/chatHandler.js";
import useUserQueries from "@/api/queries/userQueries.js";
import { ChatEvent, MessageRequest, MessageResponse } from "@/api/schemas/inferred/chat.js";
import { ResId } from "@/api/schemas/inferred/common.js";
import { UserRepresentation, StatusType } from "@/api/schemas/native/user.js";
import { StompMessage } from "@/api/schemas/inferred/websocket.js";
import { SocketEventType } from "@/api/schemas/native/websocket.js";
import { ChatEventSchema, MessageResponseSchema } from "@/api/schemas/zod/chatZod.js";
import { useChatStore, useStompStore } from "@/services/store/zustand.js";
import { useEffect } from "react";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';

/**
 * Custom hook for managing chat socket interactions.
 *
 * This hook sets up the WebSocket connection for chat functionality, 
 * handles incoming messages and events, and provides methods to send 
 * and manipulate chat messages.
 *
 * @returns {{
 *     sendChatMessage: (inputData: MessageRequest) => void, // Function to send a chat message.
 *     deleteChatMessage: (messageId: ResId) => void,        // Function to delete a chat message.
 *     setMessageSeen: (messageId: ResId) => void,           // Function to mark a message as seen.
 *     isClientConnected: boolean                               // Indicates if the WebSocket client is connected.
 * }} - An object containing chat methods and connection status.
 */
const useChatSocket = () => {
    const { getSignedUser } = useUserQueries();
    const user = getSignedUser();
    const { setClientMethods } = useChatStore();

    const {
        hadnleRecievedMessage,
        handleChatException,
        handleLeftChat,
        handleOnlineUser,
        handleDeleteMessage,
        handleSeenMessage
    } = chatHandler();

    const { clientContext } = useStompStore();
    const { subscribe, sendMessage, isClientConnected } = clientContext;

    /**
     * Handles incoming WebSocket messages.
     *
     * This function processes incoming messages from the chat server, 
     * distinguishing between message responses and chat events. It uses 
     * Zod schemas to validate the message structure and invokes the appropriate 
     * handler based on the event type.
     *
     * @param {StompMessage} message - The incoming WebSocket message.
     */
    /**
     * Handles incoming WebSocket error messages.
     *
     * This function processes error messages delivered on the user-specific
     * error channel (`/user/{userId}/error`) by logging them and triggering
     * the chat exception handler.
     *
     * @param {StompMessage} message - The incoming WebSocket error message.
     */
    const onErrorSubscribe = (message: StompMessage) => {
        const errorMessage: string = message.body;
        console.error("Received WebSocket error:", errorMessage);
        // Dispatch to chat exception handler for consistency
        const chatEvent: ChatEvent = {
            type: SocketEventType.EXCEPTION,
            message: errorMessage,
        } as ChatEvent;
        handleChatException(chatEvent);
    };

    const onSubscribe = (message: StompMessage) => {
        const messageBody: MessageResponse | ChatEvent = JSON.parse(message.body);

        if (MessageResponseSchema.safeParse(messageBody).success) {
            return hadnleRecievedMessage(messageBody as MessageResponse);
        }

        try {
            const chatEvent: ChatEvent = ChatEventSchema.parse(messageBody);
            const eventType = chatEvent.type;

            switch (eventType) {
                case SocketEventType.CONNECT:
                case SocketEventType.DISCONNECT:
                    return handleOnlineUser(chatEvent);
                case SocketEventType.DELETE_MESSAGE:
                    return handleDeleteMessage(chatEvent);
                case SocketEventType.SEEN_MESSAGE:
                    return handleSeenMessage(chatEvent);
                case SocketEventType.LEFT_CHAT:
                    return handleLeftChat(chatEvent);
                case SocketEventType.EXCEPTION:
                    return handleChatException(chatEvent);
                default:
                    throw new Error("(!) ChatEventType value is unknown");
            }
        } catch (error: unknown) {
            if (error instanceof ZodError) {
                console.error(fromZodError(error).message);
            } else {
                console.error("Caught error on processing chat event: ", (error as Error).message);
            }
        }
    };

    /**
     * Sends a chat message to the server.
     *
     * @param {MessageRequest} inputData - The message data to be sent.
     * @throws Will throw an error if sendMessage is undefined.
     */
    const sendChatMessage = (inputData: MessageRequest) => {
        if (sendMessage) {
            sendMessage("/app/private/chat", inputData);
        } else {
            throw new Error("sendMessage is undefined");
        }
    };
    /**
     * Sets the current user's online status.
     *
     * @param {StatusType} status - The status to set (ONLINE or OFFLINE)
     */
    const setOnlineStatus = (status: StatusType) => {
        if (!sendMessage || !user) return;
        
        const userRep: UserRepresentation = {
            email: user.email,
            firstname: "",
            lastname: "",
            statusType: status,
            username: user.username,
        };
        
        sendMessage("/app/user/setOnlineStatus", userRep);
    };

    /**
     * Requests the current list of online users from the server.
     */
    const fetchOnlineUsers = () => {
        if (!sendMessage) return;
        sendMessage("/app/user/onlineUsers", {});
    };


    /**
     * Deletes a chat message on the server.
     *
     * @param {ResId} messageId - The identifier of the message to be deleted.
     * @throws Will throw an error if sendMessage is undefined.
     */
    const deleteChatMessage = (messageId: ResId) => {
        if (sendMessage) {
            sendMessage(`/app/private/chat/delete/${messageId}`, messageId);
        } else {
            throw new Error("sendMessage is undefined");
        }
    };

    /**
     * Marks a chat message as seen on the server.
     *
     * @param {ResId} messageId - The identifier of the message to be marked as seen.
     * @throws Will throw an error if sendMessage is undefined.
     */
    const setMessageSeen = (messageId: ResId) => {
        if (sendMessage) {
            sendMessage(`/app/private/chat/seen/${messageId}`, messageId);
        } else {
            throw new Error("sendMessage is undefined");
        }
    };

    /**
     * Sends a join event for a specific chat.
     *
     * @param {ResId} chatId - The identifier of the chat to join.
     */
    const joinChat = (chatId: ResId) => {
        if (!sendMessage) {
            throw new Error("sendMessage is undefined");
        }
        const chatEvent: ChatEvent = {
            type: SocketEventType.JOINED_CHAT,
            chatId: chatId,
            actorId: user?.id,
        } as ChatEvent;
        sendMessage("/app/private/chat/join", chatEvent);
    };

    /**
     * Sends a leave event for a specific chat.
     *
     * @param {ResId} chatId - The identifier of the chat to leave.
     */
    const leaveChat = (chatId: ResId) => {
        if (!sendMessage) {
            throw new Error("sendMessage is undefined");
        }
        const chatEvent: ChatEvent = {
            type: SocketEventType.LEFT_CHAT,
            chatId: chatId,
            actorId: user?.id,
        } as ChatEvent;
        sendMessage("/app/private/chat/leave", chatEvent);
    };

    const clientMethods = { sendChatMessage, deleteChatMessage, setMessageSeen, joinChat, leaveChat, setOnlineStatus, fetchOnlineUsers, isClientConnected };

    /**
     * Sets up the chat subscriptions and client methods.
     *
     * This function subscribes to the appropriate chat channels and 
     * provides client methods for sending and managing messages.
     */
    const setup = () => {
        if (!isClientConnected || !user || !subscribe) return;
        subscribe(`/user/${user.id}/private/chat/event`, onSubscribe);
        subscribe(`/user/${user.id}/private/chat`, onSubscribe);
        subscribe(`/user/${user.id}/error`, onErrorSubscribe);
        setClientMethods(clientMethods);
    };

    useEffect(setup, [subscribe, sendMessage, isClientConnected, user]);

    return clientMethods;
};

export default useChatSocket;