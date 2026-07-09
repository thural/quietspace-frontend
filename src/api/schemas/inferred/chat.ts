import { z } from "zod";
import {
    AtLeastTwoElemSchema,
    ChatEventSchema,
    ChatListSchema,
    ChatResponseSchema,
    CreateChatSchema,
    MessageRequestSchema,
    MessagePageSchema,
    CursorMessagePageSchema,
    MessageResponseSchema
} from "../zod/chatZod";


export type ChatEvent = z.infer<typeof ChatEventSchema>;
export type MessageRequest = z.infer<typeof MessageRequestSchema>;
export type MessageResponse = z.infer<typeof MessageResponseSchema>;
export type ChatResponse = z.infer<typeof ChatResponseSchema>;
export type CreateChatRequest = z.infer<typeof CreateChatSchema>;
export type PagedMessage = z.infer<typeof MessagePageSchema>;
export type CursorPagedMessage = z.infer<typeof CursorMessagePageSchema>;
export type ChatList = z.infer<typeof ChatListSchema>;

export type AtLeastTwoElems<T> = z.infer<ReturnType<typeof AtLeastTwoElemSchema<z.ZodType<T>>>>;