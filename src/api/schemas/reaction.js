import {z} from "zod";
import {BaseSchema, ContentTypeSchema, ResIdSchema} from "./common";

export const ReactionType = Object.freeze({
    LIKE: "LIKE",
    DISLIKE: "DISLIKE"
});

export const ReactionTypeSchema = z.enum(ReactionType);

export const ReactionRequestSchema = z.object({
    userId: ResIdSchema,
    contentId: ResIdSchema,
    reactionType: ReactionTypeSchema,
    contentType: ContentTypeSchema
});

export const ReactionResponseSchema = BaseSchema.extend({
    username: z.string(),
    userId: ResIdSchema,
    contentId: ResIdSchema,
    reactionType: ReactionTypeSchema
});

/**
 * @typedef {z.infer<typeof ReactionTypeSchema>} ReactionType
 * @typedef {z.infer<typeof ReactionRequestSchema>} ReactionRequest
 * @typedef {z.infer<typeof ReactionResponseSchema>} ReactionResponse
 */
