import {
    fetchCommentsByPostId,
    fetchCreateComment,
    fetchDeleteComment,
    fetchLatestComment
} from "@/api/requests/commentRequests";
import {CommentRequest, CommentResponse, PagedComment} from "@/api/schemas/comment";
import {ResId} from "@/api/schemas/common";
import {useMutation, useQuery} from "@tanstack/react-query";
import {useAuthStore} from "../store/zustand";
import {ConsumerFn} from "@/types/genericTypes";
import {QueryProps} from "@/types/hookPropTypes";
import useCommentQueryCache from "@/api/queries/useCommentQueryCache.tsx"


export const useGetComments = (postId: ResId) => {
    useAuthStore();
    return useQuery({
        queryKey: ["posts", postId, "comments"],
        queryFn: async (): Promise<PagedComment> => {
            return await fetchCommentsByPostId(postId);
        },
        staleTime: 1000 * 60 * 6, // keep data fresh up to 6 minutes
        refetchInterval: 1000 * 60 * 3, // refetch data after 3 minutes on idle
    })
}


export const useGetLatestComment = (userId: ResId, postId: ResId) => {
    useAuthStore();
    return useQuery({
        queryKey: ["posts", postId, "comments", "latest"],
        queryFn: async (): Promise<CommentResponse> => {
            return await fetchLatestComment(userId, postId);
        },
        staleTime: 1000 * 60 * 6,
        refetchInterval: 1000 * 60 * 3,
    })
}


interface usePostCommentProps extends QueryProps {
    postId: ResId,
    handleClose?: ConsumerFn,
}
export const usePostComment = ({
    postId: _postId, handleClose
}: usePostCommentProps) => {
    useAuthStore();

    const onSuccess = (data: CommentResponse) => {
        console.log("added comment response data: ", data);
        const { insertCommentCache } = useCommentQueryCache();
        insertCommentCache(data);
        handleClose && handleClose();
    }

    const onError = (error: Error) => {
        console.log("error on adding comment: ", error.message)
    }

    return useMutation({
        mutationFn: async (commentData: CommentRequest): Promise<CommentResponse> => {
            return await fetchCreateComment(commentData);
        },
        onSuccess,
        onError,
    })
}


export const useDeleteComment = () => {

    useAuthStore();

    const onSuccess = (data: Response, variables: ResId) => {
        const commentId = variables;
        console.log("response data on comment deletion: ", data);
        const { deleteCommentCache } = useCommentQueryCache();
        deleteCommentCache(commentId)
    }

    const onError = (error: Error) => {
        console.log("error on deleting comment: ", error.message);
    }

    return useMutation({
        mutationFn: async (commentId: ResId): Promise<Response> => {
            return await fetchDeleteComment(commentId);
        },
        onSuccess,
        onError,
    })
}


