import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import {DataUtils} from "@/modules/utils/data";
import { getQueryData, setQueryData } from "@/core/queryCache";

const { getInitInfinitePagesObject } = DataUtils;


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
    const predicate = (page) => DataUtils.isPageMatchesByNumber(page, lastPageNumber);
    if (data !== undefined) setQueryData(queryKeys ?? ['comments'], DataUtils.pushToPageContent(data, comment, predicate));
    else setQueryData(queryKeys ?? ['comments'], getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [comment]));
}

export const updateCommentCache = (comment, queryKeys) => {
    const data = getQueryData(queryKeys ?? ['comments']);
    setQueryData(queryKeys ?? ['comments'], DataUtils.transformInfinetePages(data, comment.id, DataUtils.isPageIncludesEntity, DataUtils.updateEntityContent, comment));
}

export const deleteCommentCache = (postId, queryKeys) => {
    const oldData = getQueryData(queryKeys ?? ['comments']);
    setQueryData(queryKeys ?? ['comments'], DataUtils.transformInfinetePages(oldData, postId, DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById));
}
