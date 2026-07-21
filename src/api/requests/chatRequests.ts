import { CHAT_PATH, CHAT_PATH_BY_MEMBER } from "../../constants/apiPath";
import apiClient from "../client";
import { ChatList, CreateChatRequest, ChatResponse } from "../schemas/chat";
import { JwtToken, ResId } from "../schemas/common";
import { UserResponse } from "../schemas/user";


export const fetchChatByUserId = async (userId: ResId, token: JwtToken): Promise<ChatList> => (
    await apiClient.get(CHAT_PATH_BY_MEMBER + `/${userId}`)
);

export const fetchChatById = async (chatId: ResId, token: JwtToken): Promise<ChatResponse> => (
    await apiClient.get(CHAT_PATH + `/${chatId}`)
);

export const fetchCreateChat = async (body: CreateChatRequest, token: JwtToken): Promise<ChatResponse> => (
    await apiClient.post(CHAT_PATH, body)
);

export const fetchAddMemberWithId = async (chatId: ResId, userId: ResId, token: JwtToken): Promise<UserResponse> => (
    await apiClient.patch(CHAT_PATH + `/${chatId}/members/add/${userId}`)
);

export const fetchPopMemberWithId = async (chatId: ResId, userId: ResId, token: JwtToken): Promise<UserResponse> => (
    await apiClient.patch(CHAT_PATH + `/${chatId}/members/remove/${userId}`)
);

export const fetchDeleteChat = async (chatId: ResId, token: JwtToken): Promise<any> => (
    await apiClient.delete(CHAT_PATH + `/${chatId}`)
);