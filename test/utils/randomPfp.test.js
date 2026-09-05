import {
    generatePfp,
    generatePfpUrls,
    pfpSourceLinkBeam,
    pfpSourceLinkBeamMarble,
    pfpSourceLinkEmoji
} from '@/modules/utils/random';

describe('randomPfp', () => {
    describe('generatePfp', () => {
        it('should return marble URL for "marble" type', () => {
            expect(generatePfp('marble')).toBe(pfpSourceLinkBeamMarble);
        });

        it('should return beam URL for "beam" type', () => {
            expect(generatePfp('beam')).toBe(pfpSourceLinkBeam);
        });

        it('should return emoji URL for unknown type', () => {
            expect(generatePfp('unknown')).toBe(pfpSourceLinkEmoji);
        });

        it('should return emoji URL for empty string', () => {
            expect(generatePfp('')).toBe(pfpSourceLinkEmoji);
        });
    });

    describe('generatePfpUrls', () => {
        it('should generate specified number of URLs', () => {
            const result = generatePfpUrls(5, 'beam');
            const urls = result.getAllUrls();
            expect(urls).toHaveLength(5);
            urls.forEach(url => {
                expect(url).toBe(pfpSourceLinkBeam);
            });
        });

        it('should return URLs one at a time via getUrl', () => {
            const result = generatePfpUrls(3, 'marble');
            expect(result.getUrl()).toBe(pfpSourceLinkBeamMarble);
            expect(result.getUrl()).toBe(pfpSourceLinkBeamMarble);
            expect(result.getUrl()).toBe(pfpSourceLinkBeamMarble);
        });

        it('should return random URL after all URLs are consumed', () => {
            const result = generatePfpUrls(2, 'beam');
            expect(result.getUrl()).toBe(pfpSourceLinkBeam);
            expect(result.getUrl()).toBe(pfpSourceLinkBeam);
            // Third call should return a random one from the array
            const thirdUrl = result.getUrl();
            expect([pfpSourceLinkBeam]).toContain(thirdUrl);
        });

        it('should return all URLs via getAllUrls', () => {
            const result = generatePfpUrls(3, 'emoji');
            const allUrls = result.getAllUrls();
            expect(allUrls).toHaveLength(3);
            allUrls.forEach(url => {
                expect(url).toBe(pfpSourceLinkEmoji);
            });
        });
    });
});
