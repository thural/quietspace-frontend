import {
    fetchCommentsByPostId,
    fetchCreateComment,
    fetchDeleteComment,
    fetchLatestComment
} from "@/api/requests/commentRequests";
import { insertCommentCache, deleteCommentCache } from "@/api/queries/useCommentQueryCache";
import { setQueryData } from "@/core/queryCache";
import { useAuthStore } from "../store/zustand";
import { emit, EVENT } from "@/core/EventBus";


export const getComments = async (postId) => {
    useAuthStore.getState();

    try {
        const data = await fetchCommentsByPostId(postId);
        setQueryData(["posts", postId, "comments"], data);
        return data;
    } catch (error) {
        console.log("error fetching comments:", error.message);
    }
};


export const getLatestComment = async (userId, postId) => {
    useAuthStore.getState();

    try {
        const data = await fetchLatestComment(userId, postId);
        setQueryData(["posts", postId, "comments", "latest"], data);
        return data;
    } catch (error) {
        console.log("error fetching latest comment:", error.message);
    }
};


export const postComment = async (commentData, handleClose) => {
    useAuthStore.getState();

    try {
        const data = await fetchCreateComment(commentData);
        console.log("added comment response data: ", data);
        insertCommentCache(data);
        emit(EVENT.COMMENT_CREATED, { comment: data, postId: commentData.postId });
        handleClose && handleClose();
        return data;
    } catch (error) {
        console.log("error on adding comment: ", error.message);
    }
};


export const deleteComment = async (commentId) => {
    useAuthStore.getState();

    try {
        const data = await fetchDeleteComment(commentId);
        console.log("response data on comment deletion: ", data);
        deleteCommentCache(commentId);
        emit(EVENT.COMMENT_DELETED, { commentId });
        return data;
    } catch (error) {
        console.log("error on deleting comment: ", error.message);
    }
};
