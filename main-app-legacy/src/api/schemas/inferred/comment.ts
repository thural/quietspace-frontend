import { z } from "zod";
import {
    CommentRequestSchema,
    CommentResponseSchema,
    PagedCommentSchema,
    CursorCommentSchema
} from "../zod/commentZod";

export type CommentRequest = z.infer<typeof CommentRequestSchema>;
export type CommentResponse = z.infer<typeof CommentResponseSchema>;
export type PagedComment = z.infer<typeof PagedCommentSchema>;
export type CursorComment = z.infer<typeof CursorCommentSchema>;