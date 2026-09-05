import { pfpSourceLinkBeam, pfpSourceLinkBeamMarble, pfpSourceLinkEmoji, generatePfp, pollData } from './pfp.js';
import { uuid, generateId, generatePfpUrls } from './id.js';
import { createMockRandomUtils } from './mock.js';

/** @type {import('./types.js').RandomUtils} */
export const RandomUtils = {
  pfpSourceLinkBeam,
  pfpSourceLinkBeamMarble,
  pfpSourceLinkEmoji,
  generatePfp,
  generatePfpUrls,
  uuid,
  generateId,
  pollData,
  createMock: createMockRandomUtils,
};

export { pfpSourceLinkBeam, pfpSourceLinkBeamMarble, pfpSourceLinkEmoji, generatePfp, pollData } from './pfp.js';
export { uuid, generateId, generatePfpUrls } from './id.js';

export default RandomUtils;