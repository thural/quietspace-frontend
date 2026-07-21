import { POST_URL, REACTION_PATH } from "../../constants/apiPath";
import apiClient from "../client";
import { JwtToken, ResId } from "../schemas/common";
import { PostResponse, PostRequest, PostPage, RepostRequest, VoteBody } from "../schemas/post";
import { ReactionRequest } from "../schemas/reaction";


export const fetchPosts = async (token: JwtToken, pageParams?: string | undefined): Promise<PostPage> => (
    await apiClient.get(POST_URL + (pageParams || ""))
);

export const fetchPostById = async (postId: ResId, token: JwtToken): Promise<PostResponse> => (
    await apiClient.get(POST_URL + `/${postId}`)
);

export const fetchSavedPostsByUser = async (token: JwtToken, pageParams?: string | undefined): Promise<PostPage> => (
    await apiClient.get(POST_URL + "/saved" + (pageParams || ""))
);

export const fetchPostsByUserId = async (userId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<PostPage> => (
    await apiClient.get(POST_URL + `/user/${userId}` + (pageParams || ""))
);

export const fetchPostQuery = async (queryText: string, token: JwtToken, pageParams?: string | undefined): Promise<PostPage> => (
    await apiClient.get(POST_URL + `/search?query=${queryText}` + (pageParams || ""))
);

export const fetchCreateRepost = async (body: RepostRequest, token: JwtToken): Promise<PostResponse> => (
    await apiClient.post(POST_URL + "/repost", body)
);

export const fetchCreatePost = async (body: PostRequest | FormData, token: JwtToken): Promise<PostResponse> => {
    let requestBody: PostRequest | FormData = body;
    if (!(body instanceof FormData)) {
        const formData = new FormData();
        formData.append('post', new Blob([JSON.stringify(body)], { type: 'application/json' }));
        requestBody = formData;
    }
    return await apiClient.post(POST_URL, requestBody);
};

export const fetchRepliedPostsByUserId = async (userId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<PostPage> => (
    await apiClient.get(POST_URL + `/user/${userId}/commented` + (pageParams || ""))
);

export const fetchEditPost = async (body: PostRequest, token: JwtToken, postId: ResId): Promise<PostResponse> => (
    await apiClient.put(POST_URL + `/${postId}`, body)
);

export const fetchDeletePost = async (postId: ResId, token: JwtToken): Promise<any> => (
    await apiClient.delete(POST_URL + `/${postId}`)
);

export const fetchReaction = async (reaction: ReactionRequest, token: JwtToken): Promise<any> => (
    await apiClient.post(REACTION_PATH + "/toggle-reaction", reaction)
);

export const fetchVotePoll = async (vote: VoteBody, token: JwtToken): Promise<any> => (
    await apiClient.post(POST_URL + "/vote-poll", vote)
);

export const fetchSavePost = async (postId: ResId, token: JwtToken): Promise<any> => (
    await apiClient.patch(POST_URL + `/saved/${postId}`)
);