import { BaseSchema, ResId } from "./common"

export enum ReactionType {
    LIKE = "LIKE",
    DISLIKE = "DISLIKE"
}

export interface ReactionResponse extends BaseSchema {
    contentId: ResId;
    reactionType: ReactionType;
    userId: ResId;
    username: string;
}