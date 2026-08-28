export const pfpSourceLinkBeam = "https://api.boringavatars.dev/api/avatar?variant=beam";
export const pfpSourceLinkBeamMarble = "https://api.boringavatars.dev/api/avatar?variant=marble";
export const pfpSourceLinkEmoji = "https://api.dicebear.com/8.x/fun-emoji/svg/";

/**
 * Generates the base URL for a profile picture based on the specified variant type.
 * @param {string} pfpType - The profile picture type ("marble" or "beam")
 * @returns {string} The base URL for the profile picture
 */
export const generatePfp = (pfpType) => {
    const getBaseUrl = (pfpType) => {
        switch (pfpType) {
            case "marble":
                return pfpSourceLinkBeamMarble;
            case "beam":
                return pfpSourceLinkBeam;
            default:
                return pfpSourceLinkEmoji;
        }
    }

    return getBaseUrl(pfpType);
}

/**
 * Generates a specified number of profile picture URLs of a given type.
 * @param {number} numOfUrls - The number of URLs to generate
 * @param {string} type - The profile picture type
 * @returns {{ getUrl: function(): string, getAllUrls: function(): string[] }} URL generator object
 */
export const generatePfpUrls = (numOfUrls, type) => {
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
