import { z } from "zod";
import { BaseSchema, PageContentSchema, PageSchema, ResIdSchema } from "./common";
import { ReactionResponseSchema } from "./reaction";
import { PhotoResponseSchema } from "./photo";

export const VoteBodySchema = z.object({
    userId: ResIdSchema,
    postId: ResIdSchema,
    option: z.string()
});

export const PollOptionSchema = z.object({
    id: ResIdSchema,
    label: z.string(),
    voteShare: z.string()
});

export const PollResponseSchema = BaseSchema.extend({
    votedOption: z.string(),
    voteCount: z.number(),
    options: z.array(PollOptionSchema),
    dueDate: z.string().nullable()
});

export const PollRequestSchema = z.object({
    dueDate: z.string().nullable(),
    options: z.array(z.string())
});

export const RepostResponseSchema = z.object({
    id: ResIdSchema,
    text: z.string(),
    userId: ResIdSchema,
    parentId: ResIdSchema,
    username: z.string(),
    isRepost: z.literal(true),
});

export const RepostBodySchema = z.object({
    text: z.string(),
    postId: ResIdSchema
});

export const PostRequestSchema = z.object({
    title: z.string().optional(),
    text: z.string(),
    userId: ResIdSchema,
    poll: PollRequestSchema.nullable()
});

export const PostResponseSchema = BaseSchema.extend({
    userId: ResIdSchema,
    photo: PhotoResponseSchema.optional(),
    username: z.string(),
    title: z.string(),
    text: z.string(),
    parentId: z.string().optional(),
    isRepost: z.boolean().optional(),
    poll: z.nullable(PollResponseSchema),
    repost: RepostResponseSchema.optional(),
    likeCount: z.number(),
    dislikeCount: z.number(),
    commentCount: z.number(),
    userReaction: ReactionResponseSchema,
});

export const PostListSchema = PageContentSchema(PostResponseSchema);
export const PostPageSchema = PageSchema(PostResponseSchema);

export type VoteBody = z.infer<typeof VoteBodySchema>;
export type PollOption = z.infer<typeof PollOptionSchema>;
export type PollResponse = z.infer<typeof PollResponseSchema>;
export type PollRequest = z.infer<typeof PollRequestSchema>;
export type PostRequest = z.infer<typeof PostRequestSchema>;
export type PostResponse = z.infer<typeof PostResponseSchema>;
export type RepostResponse = z.infer<typeof RepostResponseSchema>;
export type RepostRequest = z.infer<typeof RepostBodySchema>;
export type PostList = z.infer<typeof PostListSchema>;
export type PostPage = z.infer<typeof PostPageSchema>;
