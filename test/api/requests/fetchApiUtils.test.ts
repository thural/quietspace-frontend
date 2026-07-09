import { getApiResponse, getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

describe('fetchApiUtils', () => {
    let mockFetch: jest.Mock;

    beforeEach(() => {
        mockFetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: jest.fn().mockResolvedValue({}),
        } as unknown as Response);
        global.fetch = mockFetch;
    });

    describe('getApiResponse', () => {
        it('should make a GET request with correct headers', async () => {
            await getApiResponse('http://test.com/api', 'GET', null, null);

            expect(mockFetch).toHaveBeenCalledWith('http://test.com/api', {
                method: 'GET',
                headers: expect.any(Headers),
                body: null,
            });

            const callHeaders = mockFetch.mock.calls[0][1]!.headers as Headers;
            expect(callHeaders.get('content-type')).toBe('application/json');
        });

        it('should include Authorization header when token is provided', async () => {
            await getApiResponse('http://test.com/api', 'GET', null, 'my-token');

            const callHeaders = mockFetch.mock.calls[0][1]!.headers as Headers;
            expect(callHeaders.get('Authorization')).toBe('Bearer my-token');
        });

        it('should not include Authorization header when token is null', async () => {
            await getApiResponse('http://test.com/api', 'GET', null, null);

            const callHeaders = mockFetch.mock.calls[0][1]!.headers as Headers;
            expect(callHeaders.get('Authorization')).toBeNull();
        });

        it('should send JSON body for object request body', async () => {
            const body = { name: 'test' };
            await getApiResponse('http://test.com/api', 'POST', body, null);

            const options = mockFetch.mock.calls[0][1]!;
            expect(options.body).toBe(JSON.stringify(body));
        });

        it('should send FormData body when customHeaders is null', async () => {
            const formData = new FormData();
            formData.append('key', 'value');
            await getApiResponse('http://test.com/api', 'POST', formData, null, null);

            const options = mockFetch.mock.calls[0][1]!;
            expect(options.body).toBe(formData);
        });

        it('should return response when ok', async () => {
            const response = await getApiResponse('http://test.com/api', 'GET', null, null);
            expect(response.ok).toBe(true);
        });

        it('should reject when response is not ok', async () => {
            mockFetch.mockResolvedValue({ ok: false, status: 404 });

            await expect(
                getApiResponse('http://test.com/api', 'GET', null, null)
            ).rejects.toEqual({ ok: false, status: 404 });
        });

        it('should merge custom headers', async () => {
            const customHeaders = new Headers({ 'X-Custom': 'value' });
            await getApiResponse('http://test.com/api', 'GET', null, null, customHeaders);

            const callHeaders = mockFetch.mock.calls[0][1]!.headers as Headers;
            expect(callHeaders.get('X-Custom')).toBe('value');
        });
    });

    describe('getWrappedApiResponse', () => {
        it('should return response on success', async () => {
            const result = await getWrappedApiResponse('http://test.com/api', 'GET', null, null);
            expect(result.ok).toBe(true);
        });

        it('should wrap fetch errors with CustomError', async () => {
            mockFetch.mockRejectedValue({ message: 'Network error', statusCode: 0 });

            await expect(
                getWrappedApiResponse('http://test.com/api', 'GET', null, null)
            ).rejects.toThrow('Network error');
        });
    });
});
