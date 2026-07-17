import { z } from "zod";

export const ContentType = {
    POST: "POST",
    COMMENT: "COMMENT",
    MESSAGE: "MESSAGE",
    USER: "USER"
} as const;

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
    body: z.union([z.string(), z.instanceof(FormData), z.null(), z.record(z.string(), z.any())]),
});

export const ContentTypeSchema = z.enum(ContentType);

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

export type ResId = z.infer<typeof ResIdSchema>;
export type BaseSchema = z.infer<typeof BaseSchema>;
export type ResponseBase = BaseSchema;
export type JwtToken = z.infer<typeof JwtTokenSchema>;
export type FetchOptions = z.infer<typeof FetchOptionsSchema>;
export type SortProps = z.infer<typeof SortPropsSchema>;
export type PageMetadata = z.infer<typeof PageMetadataSchema>;

export type PageContent<T> = z.infer<ReturnType<typeof PageContentSchema<z.ZodType<T>>>>;
export type Page<T> = z.infer<ReturnType<typeof PageSchema<z.ZodType<T>>>>;
