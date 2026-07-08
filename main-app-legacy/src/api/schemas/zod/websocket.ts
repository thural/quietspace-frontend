import { z } from "zod";
import { SocketEventType } from "../native/websocket";

export const SocketEventTypeSchema = z.nativeEnum(SocketEventType);

export const BaseEventSchema = z.object({
    event_type: z.string().optional(),
    timestamp: z.string().optional(),
    actor_id: z.string().optional(),
    chat_id: z.string().optional(),
    message_id: z.string().optional(),
    recipient_id: z.string().optional(),
    type: SocketEventTypeSchema.optional(),
});
