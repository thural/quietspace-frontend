import { MESSAGE_PATH } from "@/constants/apiPath";
import apiClient from "../client";
import { JwtToken, ResId } from "../schemas/common";
import { MessageRequest, MessageResponse, PagedMessage } from "../schemas/chat";


export const fetchMessages = async (chatId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<PagedMessage> => (
    await apiClient.get(MESSAGE_PATH + `/chat/${chatId}` + (pageParams || ""))
);

export const fetchCreateMessage = async (body: MessageRequest, token: JwtToken): Promise<MessageResponse> => (
    await apiClient.post(MESSAGE_PATH, body)
);

export const fetchDeleteMessage = async (token: JwtToken, messageId: ResId): Promise<any> => (
    await apiClient.delete(MESSAGE_PATH + `/${messageId}`)
);

export const fetchMessageById = async (chatId: ResId, messageId: ResId, token: JwtToken): Promise<MessageResponse> => (
    await apiClient.get(MESSAGE_PATH + `/chat/${chatId}/message/${messageId}`)
);