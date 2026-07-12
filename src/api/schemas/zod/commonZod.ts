import { z } from "zod";
import { ContentType } from "../native/common";

export const ResIdSchema = z.union([z.string(), z.number()]);

export const BaseSchema = z.object({
    id: ResIdSchema,
    version: z.number().optional(),
    createDate: z.string().optional(),
    updateDate: z.string().optional()
});

export const JwtTokenSchema = z.string();

export const FetchOptionsSchema = z.object({
    method: z.string(),
    headers: z.instanceof(Headers),
    body: z.union([z.string(), z.instanceof(FormData), z.null(), z.record(z.any())]),
});

export const ContentTypeEnum = z.nativeEnum(ContentType);

export const SortPropsSchema = z.object({
    sorted: z.boolean(),
    unsorted: z.boolean(),
    empty: z.boolean()
});

export const PageMetadataSchema = z.object({
    number: z.number(),
    size: z.number(),
    totalElements: z.number(),
    totalPages: z.number()
});

export const PageContentSchema = <T extends z.ZodType>(schema: T) =>
    z.array(schema);

export const PageSchema = <T extends z.ZodType>(schema: T) =>
    z.object({
        content: PageContentSchema(schema),
        page: PageMetadataSchema
    });