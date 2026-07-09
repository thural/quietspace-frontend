import { z } from "zod";
import { SocketEventTypeSchema, BaseEventSchema } from "../zod/websocket";

export type SocketEventType = z.infer<typeof SocketEventTypeSchema>;
export type BaseEvent = z.infer<typeof BaseEventSchema>;
