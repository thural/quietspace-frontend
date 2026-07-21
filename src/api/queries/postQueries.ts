import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchPosts, fetchPostById, fetchCreatePost, fetchDeletePost, fetchSavePost } from '../requests/postRequests';
import { JwtToken, ResId } from '../schemas/common';
import { PostRequest } from '../schemas/post';

export const usePosts = (token: JwtToken, pageParams?: string) => {
  return useQuery({
    queryKey: ['posts', pageParams],
    queryFn: () => fetchPosts(token, pageParams),
  });
};

export const usePostById = (postId: ResId, token: JwtToken) => {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: () => fetchPostById(postId, token),
  });
};

export const useCreatePost = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ body, token }: { body: PostRequest | FormData, token: JwtToken }) => fetchCreatePost(body, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        }
    });
};

export const useDeletePost = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ postId, token }: { postId: ResId, token: JwtToken }) => fetchDeletePost(postId, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        }
    });
};
