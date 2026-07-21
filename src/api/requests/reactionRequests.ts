import { REACTION_PATH } from "../../constants/apiPath";
import apiClient from "../client";
import { JwtToken, ResId } from "../schemas/common";
import { ReactionResponse } from "../schemas/reaction";


export const fetchGetReactionsByContent = async (contentId: ResId, contentType: string, token: JwtToken, pageParams?: string | undefined): Promise<{ content: ReactionResponse[]; page: { number: number; size: number; totalElements: number; totalPages: number } }> => (
    await apiClient.get(REACTION_PATH + `/content`, { params: { contentId, contentType, ... (pageParams ? { pageParams } : {}) } })
);

export const fetchCountReactions = async (contentId: ResId, type: string, token: JwtToken): Promise<number> => (
    await apiClient.get(REACTION_PATH + `/count`, { params: { contentId, type } })
);

export const fetchGetReactionsByUser = async (userId: ResId, contentType: string, token: JwtToken, pageParams?: string | undefined): Promise<{ content: ReactionResponse[]; page: { number: number; size: number; totalElements: number; totalPages: number } }> => (
    await apiClient.get(REACTION_PATH + `/user`, { params: { userId, contentType, ... (pageParams ? { pageParams } : {}) } })
);