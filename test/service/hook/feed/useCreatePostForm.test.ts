jest.mock('@/api/queries/userQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/services/data/usePostData', () => ({
    useCreatePost: jest.fn(),
}));

jest.mock('@/utils/dateUtils', () => ({
    getOffsetDateTime: jest.fn().mockReturnValue('2024-01-01T00:00:00'),
}));

jest.mock('@/utils/stringUtils', () => ({
    toUpperFirstChar: jest.fn().mockReturnValue('A'),
}));

import { renderHook, act } from '@testing-library/react';
import useCreatePostForm from '@/services/hook/feed/useCreatePostForm';
import useUserQueries from '@/api/queries/userQueries';
import { useCreatePost } from '@/services/data/usePostData';

const mockUseUserQueries = useUserQueries as jest.Mock;
const mockUseCreatePost = useCreatePost as jest.Mock;

describe('useCreatePostForm', () => {
    const toggleForm = jest.fn();
    const mutate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserQueries.mockReturnValue({
            getSignedUserElseThrow: jest.fn().mockReturnValue({ id: 'user-1', username: 'admin' }),
        });
        mockUseCreatePost.mockReturnValue({ mutate });
    });

    it('should initialize with default post data', () => {
        const { result } = renderHook(() => useCreatePostForm(toggleForm));
        expect(result.current.postData.text).toBe('');
        expect(result.current.postData.title).toBe('');
        expect(result.current.postData.userId).toBe('user-1');
        expect(result.current.postData.viewAccess).toBe('anyone');
        expect(result.current.pollView.enabled).toBe(false);
    });

    it('should update text on handleChange', () => {
        const { result } = renderHook(() => useCreatePostForm(toggleForm));
        act(() => {
            result.current.handleChange({ target: { name: 'text', value: 'hello' } });
        });
        expect(result.current.postData.text).toBe('hello');
    });

    it('should toggle poll view', () => {
        const { result } = renderHook(() => useCreatePostForm(toggleForm));
        act(() => { result.current.togglePoll(); });
        expect(result.current.pollView.enabled).toBe(true);
    });

    it('should update view access on handleViewSelect', () => {
        const { result } = renderHook(() => useCreatePostForm(toggleForm));
        act(() => { result.current.handleViewSelect('friends'); });
        expect(result.current.postData.viewAccess).toBe('friends');
    });

    it('should submit form on handleSubmit', async () => {
        const { result } = renderHook(() => useCreatePostForm(toggleForm));
        act(() => {
            result.current.handleChange({ target: { name: 'text', value: 'post content' } });
        });
        await act(async () => {
            result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as SubmitEvent);
        });
        expect(mutate).toHaveBeenCalledWith(expect.any(FormData));
    });
});
