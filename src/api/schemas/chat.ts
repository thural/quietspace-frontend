import { z } from "zod";
import { BaseSchema, PageContentSchema, PageSchema, ResIdSchema } from "./common";
import { UserResponseSchema } from "./user";
import { BaseEventSchema } from "./websocket";
import { PhotoResponseSchema } from "./photo";

export const ChatEventSchema = BaseEventSchema.extend({
    chatId: ResIdSchema,
    actorId: ResIdSchema.optional(),
    messageId: ResIdSchema.optional(),
    recipientId: ResIdSchema.optional()
});

export const MessageRequestSchema = z.object({
    chatId: ResIdSchema,
    senderId: ResIdSchema,
    recipientId: ResIdSchema,
    text: z.string()
});

export const MessageResponseSchema = MessageRequestSchema.extend({
    ...BaseSchema.shape,
    senderName: z.string(),
    isSeen: z.boolean(),
    photo: PhotoResponseSchema.optional(),
});

export const ChatResponseSchema = BaseSchema.extend({
    userIds: z.array(ResIdSchema),
    members: z.array(UserResponseSchema),
    recentMessage: MessageResponseSchema.optional()
});

export const AtLeastTwoElemSchema = <T extends z.ZodType>(schema: T) =>
    z.array(schema).refine((arr) => arr.length >= 2, {
        message: "array must contain at least two elements"
    });

export const CreateChatSchema = z.object({
    isGroupChat: z.boolean(),
    userIds: AtLeastTwoElemSchema(ResIdSchema),
    recipientId: ResIdSchema,
    text: z.string()
});

export const MessageListSchema = PageContentSchema(MessageResponseSchema);
export const MessagePageSchema = PageSchema(MessageResponseSchema);
export const ChatListSchema = PageContentSchema(ChatResponseSchema);

export type ChatEvent = z.infer<typeof ChatEventSchema>;
export type MessageRequest = z.infer<typeof MessageRequestSchema>;
export type MessageResponse = z.infer<typeof MessageResponseSchema>;
export type ChatResponse = z.infer<typeof ChatResponseSchema>;
export type CreateChatRequest = z.infer<typeof CreateChatSchema>;
export type MessageList = z.infer<typeof MessageListSchema>;
export type PagedMessage = z.infer<typeof MessagePageSchema>;
export type ChatList = z.infer<typeof ChatListSchema>;

export type AtLeastTwoElems<T> = z.infer<ReturnType<typeof AtLeastTwoElemSchema<z.ZodType<T>>>>;
