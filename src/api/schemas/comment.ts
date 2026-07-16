import { z } from "zod";
import { BaseSchema, PageContentSchema, PageSchema, ResIdSchema } from "./common";
import { ReactionResponseSchema } from "./reaction";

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

export type CommentRequest = z.infer<typeof CommentRequestSchema>;
export type CommentResponse = z.infer<typeof CommentResponseSchema>;
export type CommentListType = z.infer<typeof CommentList>;
export type PagedComment = z.infer<typeof PagedCommentSchema>;
