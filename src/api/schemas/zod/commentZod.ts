import { z } from "zod";
import { BaseSchema, PageContentSchema, PageSchema, ResIdSchema } from "./commonZod";
import { ReactionResponseSchema } from "./reactionZod";

export const CommentRequestSchema = z.object({
    parentId: ResIdSchema.nullable().optional(),
    postId: ResIdSchema,
    userId: ResIdSchema,
    text: z.string()
});

export const CommentResponseSchema = CommentRequestSchema.extend({
    ...BaseSchema.shape,
    username: z.string(),
    likeCount: z.number(),
    replyCount: z.number(),
    userReaction: ReactionResponseSchema
});

export const CommentList = PageContentSchema(CommentResponseSchema);

export const PagedCommentSchema = PageSchema(CommentResponseSchema);