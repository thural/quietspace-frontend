import {renderHook} from '@testing-library/react';
import getSignedUser from '@/api/queries/useUserQueryCache.tsx';
import {QueryClient, QueryClientProvider, QueryClientProviderProps} from '@tanstack/react-query';
import React from 'react';
import client from "@/api/client.ts";

const queryClient = new QueryClient();
const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={client}></QueryClientProvider>
);

describe('userQueries', () => {
    it('should initialize useUser hook', () => {
        const {result} = renderHook(() => getSignedUser(), {wrapper});
        expect(result.current.isLoading).toBe(true);
    });
});

