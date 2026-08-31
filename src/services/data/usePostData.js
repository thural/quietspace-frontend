import {
    fetchCreatePost,
    fetchCreateRepost,
    fetchDeletePost,
    fetchEditPost,
    fetchPostById,
    fetchPostQuery,
    fetchPosts,
    fetchPostsByUserId,
    fetchRepliedPostsByUserId,
    fetchSavedPostsByUser,
    fetchSavePost,
    fetchVotePoll
} from "@/api/requests/postRequests";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import {
    insertPostCache,
    updatePostCache,
    deletePostCache,
    getPostById
} from "@/api/queries/usePostQueryCache";
import { setQueryData } from "@/core/queryCache";
import { useAuthStore } from "../store/zustand";
import { buildPageParams } from "@/utils/fetchUtils";
import { emit, EVENT } from "@/core/EventBus";


export const getPagedPosts = async (pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchPosts(pageParams);
        return data;
    } catch (error) {
        console.log("error fetching posts:", error.message);
    }
};

export const getPostByIdFn = async (postId) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const data = await fetchPostById(postId);
        setQueryData(["posts", postId], data);
        return data;
    } catch (error) {
        console.log("error fetching post by id:", error.message);
    }
};

export const getSavedPostsByUserId = async (userId, pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchSavedPostsByUser(pageParams);
        return data;
    } catch (error) {
        console.log("error fetching saved posts:", error.message);
    }
};

export const getRepliedPostsByUserId = async (userId, pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchRepliedPostsByUserId(userId, pageParams);
        return data;
    } catch (error) {
        console.log("error fetching replied posts:", error.message);
    }
};


export const getPostsByUserId = async (userId, pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchPostsByUserId(userId, pageParams);
        return data;
    } catch (error) {
        console.log("error fetching posts by user id:", error.message);
    }
};


export const createPost = async (postData, toggleForm) => {
    try {
        const data = await fetchCreatePost(postData);
        console.log("post added successfully:", data);
        insertPostCache(data);
        emit(EVENT.POST_CREATED, { post: data, source: 'self' });
        toggleForm();
        return data;
    } catch (error) {
        console.log("error on post: ", error.message);
        toggleForm();
    }
};

export const createRepost = async (repostData, toggleForm) => {
    try {
        const data = await fetchCreateRepost(repostData);
        console.log("post added successfully:", data);
        insertPostCache(data);
        toggleForm();
        return data;
    } catch (error) {
        console.log("error on repost: ", error.message);
        alert("error on reposting, try again later");
    }
};

export const savePost = async (postId) => {
    const user = getSignedUser();
    if (user === undefined) throw new Error("user is undefined");

    try {
        const data = await fetchSavePost(postId);
        const userId = user.id;
        const post = getPostById(postId);
        console.assert(post !== undefined, "post cache is undefined");
        if (post !== undefined) insertPostCache(post, ["posts", userId]);
        return data;
    } catch (error) {
        console.log("error on repost: ", error.message);
        alert("error on saving post, try again later");
    }
};


export const editPost = async (postData, postId, toggleForm) => {
    try {
        const data = await fetchEditPost(postData, postId);
        console.log("post edit request was success");
        if (data !== undefined) updatePostCache(data);
        emit(EVENT.POST_UPDATED, { postId, post: data });
        toggleForm();
        return data;
    } catch (error) {
        console.log("error on editing post:", error.message);
    }
};


export const queryPosts = async (queryText, setPostQueryResult) => {
    try {
        const data = await fetchPostQuery(queryText);
        console.log("post query result: ", data.content);
        setPostQueryResult(data.content);
        return data;
    } catch (error) {
        console.log("error on querying post:", error.message);
    }
};


export const deletePost = async (postId, currentPostId, navigate) => {
    try {
        const data = await fetchDeletePost(postId);
        console.log("response data on post delete: ", data);
        deletePostCache(postId);
        emit(EVENT.POST_DELETED, { postId });
        if (currentPostId === postId) navigate("/feed");
        return data;
    } catch (error) {
        console.log("error on deleting post: ", `postId: ${postId}, error message: `, error.message);
    }
};


export const votePoll = async (postId, voteData) => {
    try {
        const data = await fetchVotePoll(voteData);
        console.log("response data on poll vote success: ", data);
        const post = getPostById(postId);
        if (post !== undefined) updatePostCache(post);
        return data;
    } catch (error) {
        console.log("error on voting poll: ", error.message);
    }
};
