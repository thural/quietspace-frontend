import { z } from "zod";
import { BaseSchema, PageSchema, ResIdSchema } from "./common";
import { BaseEventSchema } from "./websocket";

export const NotificationType = {
    FOLLOW_REQUEST: "FOLLOW_REQUEST",
    POST_REACTION: "POST_REACTION",
    MENTION: "MENTION",
    COMMENT: "COMMENT",
    COMMENT_REACTION: "COMMENT_REACTION",
    COMMENT_REPLY: "COMMENT_REPLY",
    REPOST: "REPOST"
} as const;

export const NotificationTypeSchema = z.nativeEnum(NotificationType);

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

export type NotificationType = z.infer<typeof NotificationTypeSchema>;
export type NotificationResponse = z.infer<typeof NotificationResponseSchema>;
export type NotificationEvent = z.infer<typeof NotificationEventSchema>;
export type NotificationPage = z.infer<typeof NotificationPageSchema>;
