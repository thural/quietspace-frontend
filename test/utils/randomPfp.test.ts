import { generatePfp, generatePfpUrls, pfpSourceLinkBeamMarble, pfpSourceLinkBeam } from '@/utils/randomPfp';

describe('randomPfp', () => {
    describe('generatePfp', () => {
        it('should return marble URL for marble type', () => {
            expect(generatePfp('marble')).toBe(pfpSourceLinkBeamMarble);
        });

        it('should return beam URL for beam type', () => {
            expect(generatePfp('beam')).toBe(pfpSourceLinkBeam);
        });
    });

    describe('generatePfpUrls', () => {
        it('should generate the requested number of URLs', () => {
            const result = generatePfpUrls(3, 'beam');
            expect(result.getAllUrls()).toHaveLength(3);
        });

        it('should generate one URL when count is 1', () => {
            const result = generatePfpUrls(1, 'marble');
            expect(result.getAllUrls()).toHaveLength(1);
            expect(result.getAllUrls()[0]).toBe(pfpSourceLinkBeamMarble);
        });

        it('should return URLs in sequence via getUrl', () => {
            const result = generatePfpUrls(3, 'beam');
            expect(result.getUrl()).toBe(pfpSourceLinkBeam);
            expect(result.getUrl()).toBe(pfpSourceLinkBeam);
            expect(result.getUrl()).toBe(pfpSourceLinkBeam);
        });

        it('should still return a URL after all have been consumed', () => {
            const result = generatePfpUrls(1, 'beam');
            result.getUrl();
            const url = result.getUrl();
            expect(url).toBeDefined();
            expect(typeof url).toBe('string');
        });

        it('should return empty array when count is 0', () => {
            const result = generatePfpUrls(0, 'beam');
            expect(result.getAllUrls()).toEqual([]);
        });
    });
});
