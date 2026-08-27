import {MESSAGE_PATH} from "@/constants/apiPath";
import apiClient from "../client";
import {ResId} from "@/api/schemas";
import {MessageRequest, MessageResponse, PagedMessage} from "@/api/schemas";


export const fetchMessages = async (chatId: ResId, pageParams?: string | undefined): Promise<PagedMessage> => (
    await apiClient.get(MESSAGE_PATH + `/chat/${chatId}` + (pageParams || ""))
);

export const fetchCreateMessage = async (body: MessageRequest): Promise<MessageResponse> => (
    await apiClient.post(MESSAGE_PATH, body)
);

export const fetchDeleteMessage = async (messageId: ResId): Promise<any> => (
    await apiClient.delete(MESSAGE_PATH + `/${messageId}`)
);

export const fetchMessageById = async (chatId: ResId, messageId: ResId): Promise<MessageResponse> => (
    await apiClient.get(MESSAGE_PATH + `/chat/${chatId}/message/${messageId}`)
);