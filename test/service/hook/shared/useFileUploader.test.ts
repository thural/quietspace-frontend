import { renderHook, act } from '@testing-library/react';
import { useFileUploader } from '@/services/hook/shared/useFileUploader';

describe('useFileUploader', () => {
    const fetchCallback = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should initialize with default state', () => {
        const { result } = renderHook(() => useFileUploader(fetchCallback));
        expect(result.current.file).toBeNull();
        expect(result.current.status).toBe('idle');
        expect(result.current.response).toBeNull();
    });

    it('should set file on handleFileChange', () => {
        const { result } = renderHook(() => useFileUploader(fetchCallback));
        const file = new File(['test'], 'test.txt', { type: 'text/plain' });

        act(() => {
            result.current.handleFileChange({
                target: { files: [file] },
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.file).toBe(file);
    });

    it('should upload file and set success status', async () => {
        fetchCallback.mockResolvedValue({ url: 'http://example.com/file' });
        const { result } = renderHook(() => useFileUploader(fetchCallback));
        const file = new File(['test'], 'test.txt', { type: 'text/plain' });

        act(() => {
            result.current.handleFileChange({
                target: { files: [file] },
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        await act(async () => {
            await result.current.handleFileUpload();
        });

        expect(fetchCallback).toHaveBeenCalledWith(expect.any(FormData));
        expect(result.current.status).toBe('success');
        expect(result.current.response).toEqual({ url: 'http://example.com/file' });
    });

    it('should set error status on upload failure', async () => {
        const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
        fetchCallback.mockRejectedValue(new Error('upload failed'));
        const { result } = renderHook(() => useFileUploader(fetchCallback));
        const file = new File(['test'], 'test.txt', { type: 'text/plain' });

        act(() => {
            result.current.handleFileChange({
                target: { files: [file] },
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        await act(async () => {
            await result.current.handleFileUpload();
        });

        expect(result.current.status).toBe('error');
        expect(alertSpy).toHaveBeenCalled();
        alertSpy.mockRestore();
    });

    it('should do nothing on handleFileUpload when no file is selected', async () => {
        const { result } = renderHook(() => useFileUploader(fetchCallback));

        await act(async () => {
            await result.current.handleFileUpload();
        });

        expect(fetchCallback).not.toHaveBeenCalled();
    });
});
