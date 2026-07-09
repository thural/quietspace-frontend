import { z } from "zod";
import {
    ResIdSchema,
    BaseSchema,
    JwtTokenSchema,
    FetchOptionsSchema,
    PageSchema,
    CursorResponseSchema
} from "../zod/commonZod";

export type ResId = z.infer<typeof ResIdSchema>;
export type ResponseBase = z.infer<typeof BaseSchema>;
export type JwtToken = z.infer<typeof JwtTokenSchema>;
export type FetchOptions = z.infer<typeof FetchOptionsSchema>;

export type Page<T> = z.infer<ReturnType<typeof PageSchema<z.ZodType<T>>>>;
export type CursorPage<T> = z.infer<ReturnType<typeof CursorResponseSchema<z.ZodType<T>>>>;