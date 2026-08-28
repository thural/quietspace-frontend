import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {votePoll} from "@/services/data/usePostData";
import {parseCount} from "@/utils/stringUtils";

export const usePoll = (pollData, postId) => {
    const user = getSignedUserElseThrow();
    const parsedVoteCounts = parseCount(pollData?.voteCount);

    const getStyle = (option) => {
        if (pollData.votedOption !== "not voted") {
            return option.label === pollData.votedOption ? {} : { filter: "opacity(0.3)" };
        } else return {};
    };

    const getShare = (option) => {
        if (pollData.votedOption) {
            return parseInt(option.voteShare.slice(0, -1));
        } else return 0;
    };

    const getText = (option) => {
        if (pollData.votedOption) {
            return option.voteShare;
        } else return "";
    };

    const handleVote = async (e, option) => {
        e.stopPropagation();
        const voteBody = {
            userId: user.id,
            postId: postId,
            option: option.label
        };
        await votePoll(postId, voteBody);
    };

    return {
        parsedVoteCounts,
        getStyle,
        getShare,
        getText,
        handleVote,
    };
};

export default usePoll;
