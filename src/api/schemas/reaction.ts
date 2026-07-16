import { z } from "zod";
import { BaseSchema, ResIdSchema, ContentTypeSchema } from "./common";

export const ReactionType = {
    LIKE: "LIKE",
    DISLIKE: "DISLIKE"
} as const;

export const ReactionTypeSchema = z.nativeEnum(ReactionType);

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

export type ReactionType = z.infer<typeof ReactionTypeSchema>;
export type ReactionRequest = z.infer<typeof ReactionRequestSchema>;
export type ReactionResponse = z.infer<typeof ReactionResponseSchema>;
