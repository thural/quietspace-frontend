import { commentService } from "@/services/comment/CommentService";

export const getComments = async (postId) => {
  const result = await commentService.getCommentsByPostId(postId);
  return result.success ? { data: result.data } : undefined;
};

export const getLatestComment = async (userId, postId) => {
  const result = await commentService.getLatestComment(userId, postId);
  return result.success ? { data: result.data } : undefined;
};

export const postComment = async (commentData) => {
  const result = await commentService.postComment(commentData);
  return result.success ? result.data : undefined;
};

export const deleteComment = async (commentId) => {
  const result = await commentService.deleteComment(commentId);
  return result.success ? result.data : undefined;
};