export type ResId = string | number

export interface BaseSchema {
    id: ResId
    version?: number,
    createDate: string
    updateDate?: string
}

export type JwtToken = string

export interface FetchOptions {
    method: string
    headers: Headers
    body: string | null
}

export enum ContentType {
    POST = "POST",
    COMMENT = "COMMENT",
    MESSAGE = "MESSAGE",
    USER = "USER"
}

export interface PageMetadata {
    number: number;
    size: number;
    totalElements: number;
    totalPages: number;
}

export type ContentResponse<T extends Object> = Array<T>;

export interface PagedResponse<T extends Object> {
    content: ContentResponse<T>;
    page: PageMetadata;
}