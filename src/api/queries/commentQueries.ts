import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchCreateComment, fetchDeleteComment, fetchCommentsByPostId, fetchLatestComment, fetchCommentById, fetchUpdateComment } from '../requests/commentRequests';
import { JwtToken, ResId } from '../schemas/common';
import { CommentRequest } from '../schemas/comment';

export const useCommentsByPostId = (postId: ResId, token: JwtToken, pageParams?: string) => {
  return useQuery({
    queryKey: ['comments', 'post', postId, pageParams],
    queryFn: () => fetchCommentsByPostId(postId, token, pageParams),
  });
};

export const useCreateComment = (postId: ResId) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ body, token }: { body: CommentRequest, token: JwtToken }) => fetchCreateComment(body, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['comments', 'post', postId] });
        }
    });
};

export const useDeleteComment = (postId: ResId) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ commentId, token }: { commentId: ResId, token: JwtToken }) => fetchDeleteComment(commentId, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['comments', 'post', postId] });
        }
    });
};
