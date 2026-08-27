import {COMMENT_PATH} from "@/constants/apiPath.ts";
import apiClient from "../client";
import {CommentRequest, CommentResponse, PagedComment} from "@/api/schemas";
import {ResId} from "@/api/schemas";


export const fetchCreateComment = async (body: CommentRequest): Promise<CommentResponse> => (
    await apiClient.post(COMMENT_PATH, body)
);

export const fetchDeleteComment = async (commentId: ResId): Promise<any> => (
    await apiClient.delete(COMMENT_PATH + `/${commentId}`)
);

export const fetchCommentsByPostId = async (postId: ResId, pageParams?: string | undefined): Promise<PagedComment> => (
    await apiClient.get(COMMENT_PATH + `/post/${postId}` + (pageParams || ""))
);

export const fetchLatestComment = async (userId: ResId, postId: ResId): Promise<CommentResponse> => (
    await apiClient.get(COMMENT_PATH + `/user/${userId}/post/${postId}/latest`)
);

export const fetchCommentById = async (commentId: ResId): Promise<CommentResponse> => (
    await apiClient.get(COMMENT_PATH + `/${commentId}`)
);

export const fetchCommentReplies = async (commentId: ResId, pageParams?: string | undefined): Promise<PagedComment> => (
    await apiClient.get(COMMENT_PATH + `/${commentId}/replies` + (pageParams || ""))
);

export const fetchCommentsByUserId = async (userId: ResId, pageParams?: string | undefined): Promise<PagedComment> => (
    await apiClient.get(COMMENT_PATH + `/user/${userId}` + (pageParams || ""))
);

export const fetchUpdateComment = async (commentId: ResId, body: CommentRequest): Promise<CommentResponse> => (
    await apiClient.put(COMMENT_PATH + `/${commentId}`, body)
);