import { generatePfp } from './pfp.js';

/**
 * Generates a random UUID v4
 * @returns {string} UUID string
 */
export function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Generates a random ID of specified length
 * @param {number} [length=8] - Length of the ID
 * @param {string} [charset='alphanumeric'] - Character set to use
 * @returns {string} Random ID
 */
export function generateId(length = 8, charset = 'alphanumeric') {
  let chars = '';
  if (charset.includes('alpha')) chars += 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (charset.includes('numeric')) chars += '0123456789';
  if (charset.includes('special')) chars += '-_';
  
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generates a specified number of profile picture URLs of a given type.
 * @param {number} numOfUrls - The number of URLs to generate
 * @param {string} type - The profile picture type
 * @returns {{ getUrl: function(): string, getAllUrls: function(): string[] }} URL generator object
 */
export function generatePfpUrls(numOfUrls, type) {
  const urlArray = [];

  while (urlArray.length < numOfUrls) {
    const generatedPfpUrl = generatePfp(type);
    urlArray.push(generatedPfpUrl);
  }

  let currentUrlIndex = 0;

  return {
    getUrl: () => {
      if (currentUrlIndex < numOfUrls) {
        currentUrlIndex++;
        return urlArray[currentUrlIndex - 1];
      } else {
        return urlArray[Math.floor(Math.random() * numOfUrls)];
      }
    },
    getAllUrls: () => urlArray
  }
}