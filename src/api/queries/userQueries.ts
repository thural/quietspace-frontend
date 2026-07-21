import { useQuery, useMutation } from '@tanstack/react-query';
import { fetchUser, fetchUserById, fetchToggleFollow } from '../requests/userRequests';
import { JwtToken, ResId } from '../schemas/common';

export const useUser = (token: JwtToken) => {
  return useQuery({
    queryKey: ['user', token],
    queryFn: () => fetchUser(token),
  });
};

export const useUserById = (userId: ResId, token: JwtToken) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUserById(userId, token),
  });
};

export const useToggleFollow = () => {
    return useMutation({
        mutationFn: ({ userId, token }: { userId: ResId, token: JwtToken }) => fetchToggleFollow(userId, token),
    });
};
