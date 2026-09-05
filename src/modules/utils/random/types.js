/**
 * @typedef {Object} RandomUtils
 * @property {string} pfpSourceLinkBeam
 * @property {string} pfpSourceLinkBeamMarble
 * @property {string} pfpSourceLinkEmoji
 * @property {function(string): string} generatePfp
 * @property {function(number, string): {getUrl: function(): string, getAllUrls: function(): string[]}} generatePfpUrls
 * @property {function(): string} uuid
 * @property {function(number=, string=): string} generateId
 * @property {function(Object=): RandomUtils} createMock
 */