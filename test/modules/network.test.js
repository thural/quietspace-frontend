import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { requestInterceptor, responseSuccess, responseError } from '@/modules/network/client.js';
import { ApiError } from '@/modules/network/types.js';
import { NetworkService } from '@/modules/network/index.js';

describe('network client interceptors', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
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
      const result = responseSuccess(response);
      expect(result).toEqual({ id: '1' });
    });

    it('rejects with ApiError on 401 and clears the token', async () => {
      localStorage.setItem('token', 'fake-token');

      await expect(responseError({
        response: { status: 401, data: { message: 'Unauthorized' } },
        message: 'Request failed',
      })).rejects.toThrow('Unauthorized');

      expect(localStorage.getItem('token')).toBeNull();
    });

    it('rejects with ApiError preserving the data.error on 500', async () => {
      try {
        await responseError({
          response: { status: 500, data: { error: 'Server error' } },
          message: 'Network error',
        });
        expect.unreachable();
      } catch (caught) {
        expect(caught).toBeInstanceOf(ApiError);
        expect(caught.message).toBe('Server error');
        expect(caught.status).toBe(500);
      }
    });

    it('falls back to the error message when no data message is present', async () => {
      try {
        await responseError({
          response: { status: 500 },
          message: 'Network timeout',
        });
        expect.unreachable();
      } catch (caught) {
        expect(caught.message).toBe('Network timeout');
        expect(caught.status).toBe(500);
      }
    });
  });
});

describe('NetworkService facade', () => {
  it('exposes get/post/put/patch/delete and interceptor management', () => {
    for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
      expect(typeof NetworkService[method]).toBe('function');
    }
    expect(typeof NetworkService.setAuthToken).toBe('function');
    expect(typeof NetworkService.addRequestInterceptor).toBe('function');
    expect(typeof NetworkService.addResponseInterceptor).toBe('function');
    expect(typeof NetworkService.removeInterceptor).toBe('function');
  });

  it('persists the auth token for the request interceptor', () => {
    NetworkService.setAuthToken('abc');
    expect(localStorage.getItem('token')).toBe('abc');
    NetworkService.setAuthToken(null);
    expect(localStorage.getItem('token')).toBeNull();
  });
});
