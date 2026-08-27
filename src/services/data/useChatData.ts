import {fetchChatByUserId, fetchCreateChat, fetchDeleteChat} from "@/api/requests/chatRequests";
import {fetchMessages} from "@/api/requests/messageRequests";
import {ChatList, ChatResponse, CreateChatRequest, PagedMessage} from "@/api/schemas/chat";
import {ResId} from "@/api/schemas/common";
import {QueryProps} from "@/types/hookPropTypes";
import {buildPageParams, getNextPageParam} from "@/utils/fetchUtils";
import {useInfiniteQuery, useMutation, useQuery} from "@tanstack/react-query";
import {useAuthStore} from "../store/zustand";


export const useGetChats = () => {
    const { data: authData } = useAuthStore();
    return useQuery({
        queryKey: ["chats"],
        queryFn: async (): Promise<ChatList> => {
            return await fetchChatByUserId(authData.userId);
        },
        retry: 3,
        retryDelay: 1000,
        staleTime: 1000 * 60 * 6,
        refetchInterval: 1000 * 60 * 3,
    });
}


export const useCreateChat = ({
    onSuccess,
    onError,
}: {
    onSuccess?: (data: ChatResponse) => void;
    onError?: (error: Error) => void;
}) => {

    return useMutation({
        mutationFn: async (chatBody: CreateChatRequest): Promise<ChatResponse> => {
            return await fetchCreateChat(chatBody);
        },
        onSuccess,
        onError,
    });
};


export const useGetMessagesByChatId = (chatId: ResId) => {
    const { data: isAuthenticated } = useAuthStore();
    return useInfiniteQuery({
        queryKey: ["chats", chatId, "messages"],
        queryFn: async ({ pageParam }): Promise<PagedMessage> => {
            const pageParams = buildPageParams(pageParam, 9);
            return await fetchMessages(chatId, pageParams);
        },
        select: (data) => data?.pages.flatMap((page) => page.content),
        retry: 3,
        initialPageParam: 0,
        getNextPageParam,
        retryDelay: 1000,
        enabled: isAuthenticated && !!chatId,
        staleTime: 1000 * 60 * 3,
        refetchInterval: 1000 * 60 * 6
    });
}


export interface UseDeleteChatProps extends QueryProps {
    chatId: ResId;
}
export const useDeleteChat = ({
    chatId, onSuccess, onError,
}: UseDeleteChatProps) => {
    if (chatId === undefined) throw new Error("chatId is undefined");
    return useMutation({
        mutationFn: async () => {
            return await fetchDeleteChat(chatId);
        },
        onSuccess: onSuccess as ((data: Response) => void) | undefined,
        onError,
    });
}