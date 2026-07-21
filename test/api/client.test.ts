import apiClient from '@/api/client';
import axios from 'axios';

jest.mock('axios', () => {
    const mockAxios = {
        create: jest.fn(() => mockAxios),
        interceptors: {
            request: { use: jest.fn() },
            response: { use: jest.fn() }
        },
        get: jest.fn(),
        post: jest.fn(),
        put: jest.fn(),
        patch: jest.fn(),
        delete: jest.fn(),
    };
    return {
        __esModule: true,
        default: mockAxios,
        create: jest.fn(() => mockAxios)
    };
});

describe('apiClient', () => {
    it('should have interceptors configured', () => {
        expect(apiClient.interceptors.request.use).toHaveBeenCalled();
        expect(apiClient.interceptors.response.use).toHaveBeenCalled();
    });
});
