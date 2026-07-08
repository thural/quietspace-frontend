import { CHAT_PATH } from "../../constants/apiPath";
import { getWrappedApiResponse } from "./fetchApiUtils";
import { ChatList, CreateChatRequest, ChatResponse } from "../schemas/inferred/chat";
import { JwtToken, ResId } from "../schemas/inferred/common";
import { UserResponse } from "../schemas/inferred/user";


export const fetchChatByUserId = async (token: JwtToken, pageParams?: string | undefined): Promise<ChatList> => (
    await getWrappedApiResponse(CHAT_PATH + (pageParams || ""), 'GET', null, token)
).json();

export const fetchChatById = async (chatId: ResId, token: JwtToken): Promise<ChatResponse> => (
    await getWrappedApiResponse(CHAT_PATH + `/${chatId}`, 'GET', null, token)
).json();

export const fetchCreateChat = async (body: CreateChatRequest, token: JwtToken): Promise<ChatResponse> => (
    await getWrappedApiResponse(CHAT_PATH, 'POST', body, token)
).json();

export const fetchAddMemberWithId = async (chatId: ResId, userId: ResId, token: JwtToken): Promise<UserResponse> => (
    await getWrappedApiResponse(CHAT_PATH + `/${chatId}/participants`, 'POST', null, token)
).json();

export const fetchPopMemberWithId = async (chatId: ResId, userId: ResId, token: JwtToken): Promise<UserResponse> => (
    await getWrappedApiResponse(CHAT_PATH + `/${chatId}/participants/${userId}`, 'DELETE', null, token)
).json();

export const fetchDeleteChat = async (chatId: ResId, token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(CHAT_PATH + `/${chatId}`, 'DELETE', null, token)
);