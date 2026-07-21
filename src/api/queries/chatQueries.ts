import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchChatByUserId, fetchChatById, fetchCreateChat, fetchDeleteChat } from '../requests/chatRequests';
import { JwtToken, ResId } from '../schemas/common';
import { CreateChatRequest } from '../schemas/chat';

export const useChatByUserId = (userId: ResId, token: JwtToken) => {
  return useQuery({
    queryKey: ['chat', 'user', userId],
    queryFn: () => fetchChatByUserId(userId, token),
  });
};

export const useChatById = (chatId: ResId, token: JwtToken) => {
  return useQuery({
    queryKey: ['chat', chatId],
    queryFn: () => fetchChatById(chatId, token),
  });
};

export const useCreateChat = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ body, token }: { body: CreateChatRequest, token: JwtToken }) => fetchCreateChat(body, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['chat'] });
        }
    });
};

export const useDeleteChat = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ chatId, token }: { chatId: ResId, token: JwtToken }) => fetchDeleteChat(chatId, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['chat'] });
        }
    });
};
