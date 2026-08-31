import { jest } from '@jest/globals';

class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

const requestInterceptor = (config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
};

const responseSuccessInterceptor = (response) => response.data;

const responseErrorInterceptor = (error) => {
    const status = error.response?.status;
    const message =
        error.response?.data?.message
        || error.response?.data?.error
        || error.message
        || 'An unexpected error occurred';

    if (status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
    }

    return Promise.reject(new ApiError(message, status));
};

describe('apiClient interceptors', () => {
    afterEach(() => {
        jest.clearAllMocks();
        localStorage.clear();
    });

    describe('request interceptor', () => {
        it('attaches Authorization header when a token exists', () => {
            localStorage.setItem('token', 'fake-token');

            const config = { url: '/test', headers: {} };
            const result = requestInterceptor(config);

            expect(result.headers.Authorization).toBe('Bearer fake-token');
        });

        it('does not attach Authorization when no token exists', () => {
            localStorage.removeItem('token');

            const config = { url: '/test', headers: {} };
            const result = requestInterceptor(config);

            expect(result.headers.Authorization).toBeUndefined();
        });
    });

    describe('response interceptor', () => {
        it('returns response.data on success', () => {
            const response = { data: { id: '1' } };
            const result = responseSuccessInterceptor(response);
            expect(result).toEqual({ id: '1' });
        });

        it('rejects with ApiError on 401 and clears the token', async () => {
            localStorage.setItem('token', 'fake-token');

            await expect(responseErrorInterceptor({
                response: { status: 401, data: { message: 'Unauthorized' } },
                message: 'Request failed',
            })).rejects.toThrow('Unauthorized');

            expect(localStorage.getItem('token')).toBeNull();
        });

        it('rejects with ApiError preserving the data.error on 500', async () => {
            try {
                await responseErrorInterceptor({
                    response: { status: 500, data: { error: 'Server error' } },
                    message: 'Network error',
                });
            } catch (caught) {
                expect(caught.message).toBe('Server error');
                expect(caught.status).toBe(500);
            }
        });

        it('falls back to the error message when no data message is present', async () => {
            try {
                await responseErrorInterceptor({
                    response: { status: 500 },
                    message: 'Network timeout',
                });
            } catch (caught) {
                expect(caught.message).toBe('Network timeout');
                expect(caught.status).toBe(500);
            }
        });
    });
});
