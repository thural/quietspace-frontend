import {z} from "zod";
import {BaseSchema, PageContentSchema, PageSchema, ResIdSchema} from "./common";
import {ReactionResponseSchema} from "./reaction";
import {PhotoResponseSchema} from "./photo";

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

/**
 * @typedef {z.infer<typeof VoteBodySchema>} VoteBody
 * @typedef {z.infer<typeof PollOptionSchema>} PollOption
 * @typedef {z.infer<typeof PollResponseSchema>} PollResponse
 * @typedef {z.infer<typeof PollRequestSchema>} PollRequest
 * @typedef {z.infer<typeof PostRequestSchema>} PostRequest
 * @typedef {z.infer<typeof PostResponseSchema>} PostResponse
 * @typedef {z.infer<typeof RepostResponseSchema>} RepostResponse
 * @typedef {z.infer<typeof RepostBodySchema>} RepostRequest
 * @typedef {z.infer<typeof PostListSchema>} PostList
 * @typedef {z.infer<typeof PostPageSchema>} PostPage
 */
