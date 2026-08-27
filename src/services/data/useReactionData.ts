import {fetchReaction} from "@//api/requests/postRequests";
import {ReactionRequest} from "@/api/schemas/reaction";
import {ResId} from "@/api/schemas/common";
import {useMutation, useQueryClient} from "@tanstack/react-query";


export const useToggleReaction = (postId: ResId) => {

    const queryClient = useQueryClient();

    const onSuccess = (data: Response) => {
        console.log("response data on user reaction: ", data);
        return queryClient.invalidateQueries({ queryKey: ["posts", postId] });
    }

    const onError = (error: Error) => {
        console.log("error on reacting post: ", error.message);
    }

    return useMutation({
        mutationFn: async (reactionBody: ReactionRequest): Promise<Response> => {
            return await fetchReaction(reactionBody);
        },
        onSuccess,
        onError
    })
}