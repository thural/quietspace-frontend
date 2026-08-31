import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {toggleReaction} from "@/services/data/useReactionData";

export const reactionService = (contentId) => {
    const user = getSignedUserElseThrow();

    const handleReaction = async (contentType, reactionType) => {
        const reactionBody = {
            userId: user.id,
            contentId,
            reactionType,
            contentType,
        };
        await toggleReaction(contentId, reactionBody);
    };

    return handleReaction;
};

export default reactionService;
