import {z} from "zod";
import {BaseSchema, PageSchema, ResIdSchema} from "./common";
import {BaseEventSchema} from "./websocket";

export const NotificationType = Object.freeze({
    FOLLOW_REQUEST: "FOLLOW_REQUEST",
    POST_REACTION: "POST_REACTION",
    MENTION: "MENTION",
    COMMENT: "COMMENT",
    COMMENT_REACTION: "COMMENT_REACTION",
    COMMENT_REPLY: "COMMENT_REPLY",
    REPOST: "REPOST"
});

export const NotificationTypeSchema = z.enum(NotificationType);

export const NotificationResponseSchema = BaseSchema.extend({
    actorId: ResIdSchema,
    contentId: ResIdSchema,
    isSeen: z.boolean(),
    username: z.string(),
    type: z.string(),
});

export const NotificationEventSchema = BaseEventSchema.extend({
    actorId: ResIdSchema,
    notificationId: ResIdSchema,
    recipientId: ResIdSchema
});

export const NotificationPageSchema = PageSchema(NotificationResponseSchema);

/**
 * @typedef {z.infer<typeof NotificationTypeSchema>} NotificationType
 * @typedef {z.infer<typeof NotificationResponseSchema>} NotificationResponse
 * @typedef {z.infer<typeof NotificationEventSchema>} NotificationEvent
 * @typedef {z.infer<typeof NotificationPageSchema>} NotificationPage
 */
