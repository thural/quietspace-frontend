import { REACTION_PATH } from "../../constants/apiPath";
import { getWrappedApiResponse } from "./fetchApiUtils";
import { JwtToken, ResId } from "../schemas/inferred/common";
import { ReactionRequest, ReactionResponse } from "../schemas/inferred/reaction";


export const fetchGetReactionsByContent = async (contentId: ResId, contentType: string, token: JwtToken, pageParams?: string | undefined): Promise<{ content: ReactionResponse[]; page: { number: number; size: number; totalElements: number; totalPages: number } }> => (
    await getWrappedApiResponse(REACTION_PATH + `/content?contentId=${contentId}&contentType=${contentType}` + (pageParams || ""), 'GET', null, token)
).json();

export const fetchCountReactions = async (contentId: ResId, type: string, token: JwtToken): Promise<number> => (
    await getWrappedApiResponse(REACTION_PATH + `/count?contentId=${contentId}&type=${type}`, 'GET', null, token)
).json();

export const fetchGetReactionsByUser = async (userId: ResId, contentType: string, token: JwtToken, pageParams?: string | undefined): Promise<{ content: ReactionResponse[]; page: { number: number; size: number; totalElements: number; totalPages: number } }> => (
    await getWrappedApiResponse(REACTION_PATH + `/user?userId=${userId}&contentType=${contentType}` + (pageParams || ""), 'GET', null, token)
).json();