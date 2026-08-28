import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { getInitInfinitePagesObject } from "@/utils/dataTemplates";
import {
    filterPageContentById,
    isPageIncludesEntity,
    isPageMatchesByNumber,
    pushToPageContent,
    transformInfinetePages,
    updateEntityContent
} from "@/utils/dataUtils";
import { getQueryData, setQueryData } from "@/core/queryCache";


export const getComments = () => {
    return getQueryData(["comments"]);
}

export const getCommentsById = (postId) => {
    return getQueryData(["comments", postId]);
}

export const getCommentssByUserId = (userId) => {
    return getQueryData(["comments", userId]);
}

export const getCommentsByPostId = (postId) => {
    return getQueryData(["posts", postId, "comments"]);
}

export const insertCommentCache = (comment, queryKeys) => {
    const data = getQueryData(queryKeys ?? ['comments']);
    const lastPageNumber = data.pages[0]?.page.number;
    const predicate = (page) => isPageMatchesByNumber(page, lastPageNumber);
    if (data !== undefined) setQueryData(queryKeys ?? ['comments'], pushToPageContent(data, comment, predicate));
    else setQueryData(queryKeys ?? ['comments'], getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [comment]));
}

export const updateCommentCache = (comment, queryKeys) => {
    const data = getQueryData(queryKeys ?? ['comments']);
    setQueryData(queryKeys ?? ['comments'], transformInfinetePages(data, comment.id, isPageIncludesEntity, updateEntityContent, comment));
}

export const deleteCommentCache = (postId, queryKeys) => {
    const oldData = getQueryData(queryKeys ?? ['comments']);
    setQueryData(queryKeys ?? ['comments'], transformInfinetePages(oldData, postId, isPageIncludesEntity, filterPageContentById));
}
