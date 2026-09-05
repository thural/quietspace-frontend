import {DEFAULT_PAGE_SIZE} from "@/constants/params";
import {DataUtils} from "@/modules/utils/data";
import {getQueryData, setQueryData} from "@/core/queryCache";

const { getInitInfinitePagesObject } = DataUtils;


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
    const predicate = (page) => DataUtils.isPageMatchesByNumber(page, lastPageNumber);
    if (data !== undefined) setQueryData(queryKeys ?? ['posts'], DataUtils.pushToPageContent(data, post, predicate));
    else setQueryData(queryKeys ?? ['posts'], getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [post]));
}

export const updatePostCache = (post, queryKeys) => {
    const data = getQueryData(queryKeys ?? ['posts']);
    setQueryData(queryKeys ?? ['posts'], DataUtils.transformInfinetePages(data, post.id, DataUtils.isPageIncludesEntity, DataUtils.updateEntityContent, post));
}

export const deletePostCache = (postId, queryKeys) => {
    const oldData = getQueryData(queryKeys ?? ['posts']);
    setQueryData(queryKeys ?? ['posts'], DataUtils.transformInfinetePages(oldData, postId, DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById));
}
