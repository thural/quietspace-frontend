import {CHAT_PATH, CHAT_PATH_BY_MEMBER} from "@/constants/apiPath.ts";
import apiClient from "../client";
import {ChatList, ChatResponse, CreateChatRequest, ResId, UserResponse} from "@/api/schemas";


export const fetchChatByUserId = async (userId: ResId): Promise<ChatList> => (
    await apiClient.get(CHAT_PATH_BY_MEMBER + `/${userId}`)
);

export const fetchChatById = async (chatId: ResId): Promise<ChatResponse> => (
    await apiClient.get(CHAT_PATH + `/${chatId}`)
);

export const fetchCreateChat = async (body: CreateChatRequest): Promise<ChatResponse> => (
    await apiClient.post(CHAT_PATH, body)
);

export const fetchAddMemberWithId = async (chatId: ResId, userId: ResId): Promise<UserResponse> => (
    await apiClient.patch(CHAT_PATH + `/${chatId}/members/add/${userId}`)
);

export const fetchPopMemberWithId = async (chatId: ResId, userId: ResId): Promise<UserResponse> => (
    await apiClient.patch(CHAT_PATH + `/${chatId}/members/remove/${userId}`)
);

export const fetchDeleteChat = async (chatId: ResId): Promise<any> => (
    await apiClient.delete(CHAT_PATH + `/${chatId}`)
);