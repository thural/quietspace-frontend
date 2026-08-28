import {DEFAULT_PAGE_SIZE} from "@/constants/params";
import {getInitInfinitePagesObject} from "@/utils/dataTemplates";
import {
    filterPageContentById,
    isPageIncludesEntity,
    isPageMatchesByNumber,
    pushToPageContent,
    transformInfinetePages,
    updateEntityContent
} from "@/utils/dataUtils";
import {getQueryData, setQueryData} from "@/core/queryCache";


export const getPosts = () => {
    return getQueryData(["posts"]);
}

export const getPostsByUserId = (userId) => {
    return getQueryData(["posts", userId]);
}

export const getPostById = (postId) => {
    return getQueryData(["posts", postId]);
}

export const insertPostCache = (post, queryKeys) => {
    const data = getQueryData(queryKeys ?? ['posts']);
    const lastPageNumber = data.pages[0]?.page.number;
    const predicate = (page) => isPageMatchesByNumber(page, lastPageNumber);
    if (data !== undefined) setQueryData(queryKeys ?? ['posts'], pushToPageContent(data, post, predicate));
    else setQueryData(queryKeys ?? ['posts'], getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [post]));
}

export const updatePostCache = (post, queryKeys) => {
    const data = getQueryData(queryKeys ?? ['posts']);
    setQueryData(queryKeys ?? ['posts'], transformInfinetePages(data, post.id, isPageIncludesEntity, updateEntityContent, post));
}

export const deletePostCache = (postId, queryKeys) => {
    const oldData = getQueryData(queryKeys ?? ['posts']);
    setQueryData(queryKeys ?? ['posts'], transformInfinetePages(oldData, postId, isPageIncludesEntity, filterPageContentById));
}
