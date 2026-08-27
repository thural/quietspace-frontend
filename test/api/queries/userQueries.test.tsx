import {jest} from '@jest/globals';
import {renderHook} from '@testing-library/react';
import React from 'react';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';

let useUserQueryCache: any;

beforeAll(async () => {
    await jest.unstable_mockModule('@/api/client', () => ({
        __esModule: true,
        default: {
            get: jest.fn(),
            post: jest.fn(),
            interceptors: { request: { use: jest.fn() }, response: { use: jest.fn() } },
        },
    }));

    const mod = await import('@/api/queries/useUserQueryCache');
    useUserQueryCache = mod.default;
});

const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
});
const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('userQueries', () => {
    it('should initialize useUser hook', () => {
        const {result} = renderHook(() => useUserQueryCache().getSignedUser(), {wrapper});
        expect(result.current).toBeUndefined();
    });
});
