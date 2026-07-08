import chatHandler from "../hook/chat/chatHandler.js";
import useUserQueries from "@/api/queries/userQueries.js";
import { ChatEvent, MessageRequest, MessageResponse } from "@/api/schemas/inferred/chat.js";
import { ResId } from "@/api/schemas/inferred/common.js";
import { ChatEventSchema, MessageResponseSchema } from "@/api/schemas/zod/chatZod.js";
import { useChatStore, useSocketStore } from "@/services/store/zustand.js";
import { useEffect, useCallback } from "react";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';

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

    const { clientContext } = useSocketStore();
    const { socket, isConnected, on, off, emit } = clientContext;

    const onChatEvent = useCallback((messageBody: ChatEvent | MessageResponse) => {
        if (MessageResponseSchema.safeParse(messageBody).success) {
            return hadnleRecievedMessage(messageBody as MessageResponse);
        }

        try {
            const chatEvent: ChatEvent = ChatEventSchema.parse(messageBody);
            const eventType = chatEvent.type;

            switch (eventType) {
                case "JOIN_CHAT":
                case "LEAVE_CHAT":
                    return handleOnlineUser(chatEvent);
                case "DELETE_MESSAGE":
                    return handleDeleteMessage(chatEvent);
                case "SEEN_MESSAGE":
                    return handleSeenMessage(chatEvent);
                case "CHAT_CREATED":
                    return handleLeftChat(chatEvent);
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
    }, [hadnleRecievedMessage, handleChatException, handleOnlineUser, handleDeleteMessage, handleSeenMessage, handleLeftChat]);

    const sendChatMessage = useCallback((inputData: MessageRequest) => {
        if (emit) {
            emit("send_message", inputData);
        } else {
            throw new Error("emit is undefined");
        }
    }, [emit]);

    const deleteChatMessage = useCallback((messageId: ResId) => {
        if (emit && user) {
            emit("delete_message", { message_id: messageId, user_id: user.id });
        } else {
            throw new Error("emit is undefined");
        }
    }, [emit, user]);

    const setMessageSeen = useCallback((messageId: ResId) => {
        if (emit && user) {
            emit("seen_message", { message_id: messageId, user_id: user.id });
        } else {
            throw new Error("emit is undefined");
        }
    }, [emit, user]);

    const clientMethods = { sendChatMessage, deleteChatMessage, setMessageSeen, isClientConnected: isConnected };

    useEffect(() => {
        if (!isConnected || !user || !on || !off) return;

        on("new_message", onChatEvent);
        on("message_in_chat", onChatEvent);
        on("chat_event", onChatEvent);
        setClientMethods(clientMethods);

        return () => {
            off("new_message", onChatEvent);
            off("message_in_chat", onChatEvent);
            off("chat_event", onChatEvent);
        };
    }, [isConnected, user, on, off, onChatEvent, setClientMethods, clientMethods]);

    return clientMethods;
};

export default useChatSocket;
