import { DEFAULT_PAGE_SIZE } from "@/constants/params";

export interface CursorPage<T> {
    items: T[];
    next_cursor?: string | null;
    has_more: boolean;
}

export const buildPageParams = (cursor: string | null | undefined, pageSize: number = DEFAULT_PAGE_SIZE): string => {
    const params = new URLSearchParams();
    params.set("limit", pageSize.toString());
    if (cursor) {
        params.set("cursor", cursor);
    }
    return `?${params.toString()}`;
};

export const getNextPageParam = <T extends { has_more?: boolean; next_cursor?: string | null }>(
    lastPage: T
): string | null | undefined => {
    if (!lastPage.has_more) return undefined;
    return lastPage.next_cursor ?? undefined;
};