import { COMMENT_PATH } from "../../constants/apiPath";
import apiClient from "../client";
import { CommentRequest, CommentResponse, PagedComment } from "../schemas/comment";
import { JwtToken, ResId } from "../schemas/common";


export const fetchCreateComment = async (body: CommentRequest, token: JwtToken): Promise<CommentResponse> => (
    await apiClient.post(COMMENT_PATH, body)
);

export const fetchDeleteComment = async (commentId: ResId, token: JwtToken): Promise<any> => (
    await apiClient.delete(COMMENT_PATH + `/${commentId}`)
);

export const fetchCommentsByPostId = async (postId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<PagedComment> => (
    await apiClient.get(COMMENT_PATH + `/post/${postId}` + (pageParams || ""))
);

export const fetchLatestComment = async (userId: ResId, postId: ResId, token: JwtToken): Promise<CommentResponse> => (
    await apiClient.get(COMMENT_PATH + `/user/${userId}/post/${postId}/latest`)
);

export const fetchCommentById = async (commentId: ResId, token: JwtToken): Promise<CommentResponse> => (
    await apiClient.get(COMMENT_PATH + `/${commentId}`)
);

export const fetchCommentReplies = async (commentId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<PagedComment> => (
    await apiClient.get(COMMENT_PATH + `/${commentId}/replies` + (pageParams || ""))
);

export const fetchCommentsByUserId = async (userId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<PagedComment> => (
    await apiClient.get(COMMENT_PATH + `/user/${userId}` + (pageParams || ""))
);

export const fetchUpdateComment = async (commentId: ResId, body: CommentRequest, token: JwtToken): Promise<CommentResponse> => (
    await apiClient.put(COMMENT_PATH + `/${commentId}`, body)
);