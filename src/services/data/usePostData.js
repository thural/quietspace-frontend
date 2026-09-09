import { postService } from "@/services/post/PostService";
import { repostService } from "@/services/repost/RepostService";
import { pollService } from "@/services/poll/PollService";
import { useAuthStore } from "@/modules/store/stores.js";
import { getSignedUser } from "@/api/queries/useUserQueryCache";

export const getPagedPosts = async (pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.getPagedPosts(pageParam);
  return result.success ? result.data : undefined;
};

export const getPostByIdFn = async (postId) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.getPostById(postId);
  return result.success ? result.data : undefined;
};

export const getPostsByUserId = async (userId, pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.getPostsByUserId(userId, pageParam);
  return result.success ? result.data : undefined;
};

export const getRepliedPostsByUserId = async (userId, pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.getRepliedPostsByUserId(userId, pageParam);
  return result.success ? result.data : undefined;
};

export const getSavedPostsByUserId = async (userId, pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.getSavedPostsByUserId(userId, pageParam);
  return result.success ? result.data : undefined;
};

export const createPost = async (postData) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.createPost(postData);
  return result.success ? result.data : undefined;
};

export const createRepost = async (repostData) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await repostService.createRepost(repostData);
  return result.success ? result.data : undefined;
};

export const savePost = async (postId) => {
  const user = getSignedUser();
  if (user === undefined) throw new Error("user is undefined");
  
  const result = await postService.savePost(postId);
  return result.success ? result.data : undefined;
};

export const editPost = async (postData, postId) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return undefined;
  
  const result = await postService.editPost(postData, postId);
  return result.success ? result.data : undefined;
};

import { fetchPostQuery } from "@/api/requests/postRequests";

export const queryPosts = async (queryText, setPostQueryResult) => {
  try {
    const data = await fetchPostQuery(queryText);
    setPostQueryResult(data.content);
    return data;
  } catch (error) {
    console.log("error on querying post:", error.message);
  }
};

export const deletePost = async (postId) => {
  const result = await postService.deletePost(postId);
  return result.success ? result.data : undefined;
};

export const votePoll = async (postId, voteData) => {
  const result = await pollService.votePoll(postId, voteData);
  return result.success ? result.data : undefined;
};