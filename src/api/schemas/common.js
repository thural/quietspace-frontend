import {z} from "zod";

export const ContentType = Object.freeze({
    POST: "POST",
    COMMENT: "COMMENT",
    MESSAGE: "MESSAGE",
    USER: "USER"
});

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

/**
 * @template {z.ZodType} T
 * @param {T} schema
 * @returns {z.ZodArray<T>}
 */
export const PageContentSchema = (schema) =>
    z.array(schema);

/**
 * @template {z.ZodType} T
 * @param {T} schema
 * @returns {z.ZodObject<{content: z.ZodArray<T>, page: typeof PageMetadataSchema}>}
 */
export const PageSchema = (schema) =>
    z.object({
        content: PageContentSchema(schema),
        page: PageMetadataSchema
    });

/**
 * @typedef {z.infer<typeof ResIdSchema>} ResId
 * @typedef {z.infer<typeof BaseSchema>} ResponseBase
 * @typedef {z.infer<typeof JwtTokenSchema>} JwtToken
 * @typedef {z.infer<typeof FetchOptionsSchema>} FetchOptions
 * @typedef {z.infer<typeof SortPropsSchema>} SortProps
 * @typedef {z.infer<typeof PageMetadataSchema>} PageMetadata
 * @template T
 * @typedef {z.infer<ReturnType<typeof PageContentSchema<z.ZodType<T>>>>} PageContent
 * @template T
 * @typedef {z.infer<ReturnType<typeof PageSchema<z.ZodType<T>>>>} Page
 */
