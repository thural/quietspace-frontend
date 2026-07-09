import { DEFAULT_PAGE_SIZE } from '@/constants/params';

describe('params', () => {
    describe('DEFAULT_PAGE_SIZE', () => {
        it('should be 9', () => {
            expect(DEFAULT_PAGE_SIZE).toBe(9);
        });
    });
});
