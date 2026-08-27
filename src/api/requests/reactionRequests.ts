import {REACTION_PATH} from "@/constants/apiPath.ts";
import apiClient from "../client";
import {ResId} from "@/api/schemas";
import {ReactionResponse} from "@/api/schemas";


export const fetchGetReactionsByContent = async (contentId: ResId, contentType: string, pageParams?: string | undefined): Promise<{ content: ReactionResponse[]; page: { number: number; size: number; totalElements: number; totalPages: number } }> => (
    await apiClient.get(REACTION_PATH + `/content`, { params: { contentId, contentType, ... (pageParams ? { pageParams } : {}) } })
);

export const fetchCountReactions = async (contentId: ResId, type: string): Promise<number> => (
    await apiClient.get(REACTION_PATH + `/count`, { params: { contentId, type } })
);

export const fetchGetReactionsByUser = async (userId: ResId, contentType: string, pageParams?: string | undefined): Promise<{ content: ReactionResponse[]; page: { number: number; size: number; totalElements: number; totalPages: number } }> => (
    await apiClient.get(REACTION_PATH + `/user`, { params: { userId, contentType, ... (pageParams ? { pageParams } : {}) } })
);