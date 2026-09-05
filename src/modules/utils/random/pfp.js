export const pfpSourceLinkBeam = "https://api.boringavatars.dev/api/avatar?variant=beam";
export const pfpSourceLinkBeamMarble = "https://api.boringavatars.dev/api/avatar?variant=marble";
export const pfpSourceLinkEmoji = "https://api.dicebear.com/8.x/fun-emoji/svg/";

/**
 * Mock poll data for testing
 */
export const pollData = {
    votedOption: "Chrome",
    voteCount: 24,
    isEnded: false,
    options: [
        {
            label: "Chrome",
            voteShare: 49
        },
        {
            label: "Edge",
            voteShare: 30,
        },
        {
            label: "Firefox",
            voteShare: 14
        },
        {
            label: "Brave",
            voteShare: 7
        }
    ]
};

/**
 * Generates the base URL for a profile picture based on the specified variant type.
 * @param {string} pfpType - The profile picture type ("marble" or "beam")
 * @returns {string} The base URL for the profile picture
 */
export function generatePfp(pfpType) {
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