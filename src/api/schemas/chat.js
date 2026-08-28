import {z} from "zod";
import {BaseSchema, PageContentSchema, PageSchema, ResIdSchema} from "./common";
import {UserResponseSchema} from "./user";
import {BaseEventSchema} from "./websocket";
import {PhotoResponseSchema} from "./photo";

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

/**
 * @template {z.ZodType} T
 * @param {T} schema
 * @returns {z.ZodEffects<z.ZodArray<T>>}
 */
export const AtLeastTwoElemSchema = (schema) =>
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

/**
 * @typedef {z.infer<typeof ChatEventSchema>} ChatEvent
 * @typedef {z.infer<typeof MessageRequestSchema>} MessageRequest
 * @typedef {z.infer<typeof MessageResponseSchema>} MessageResponse
 * @typedef {z.infer<typeof ChatResponseSchema>} ChatResponse
 * @typedef {z.infer<typeof CreateChatSchema>} CreateChatRequest
 * @typedef {z.infer<typeof MessageListSchema>} MessageList
 * @typedef {z.infer<typeof MessagePageSchema>} PagedMessage
 * @typedef {z.infer<typeof ChatListSchema>} ChatList
 * @template T
 * @typedef {z.infer<ReturnType<typeof AtLeastTwoElemSchema<z.ZodType<T>>>>} AtLeastTwoElems
 */
