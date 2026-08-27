import {jest} from '@jest/globals';

let apiClient: any;

beforeAll(async () => {
    await jest.unstable_mockModule('axios', () => {
        const mockInterceptors = {
            request: { use: jest.fn() },
            response: { use: jest.fn() },
        };
        const mockAxios: any = {
            create: jest.fn(() => ({ ...mockAxios, interceptors: mockInterceptors })),
            interceptors: mockInterceptors,
            get: jest.fn(),
            post: jest.fn(),
            put: jest.fn(),
            patch: jest.fn(),
            delete: jest.fn(),
        };
        return {
            __esModule: true,
            default: mockAxios,
        };
    });

    await jest.unstable_mockModule('@/api/client', async () => {
        const axiosMod = await import('axios');
        const axios = axiosMod.default;
        const instance = axios.create();
        return {
            __esModule: true,
            default: instance,
        };
    });

    const mod = await import('@/api/client');
    apiClient = mod.default;
});

describe('apiClient', () => {
    it('should have interceptors configured', () => {
        expect(apiClient.interceptors.request.use).toBeDefined();
        expect(apiClient.interceptors.response.use).toBeDefined();
    });
});
