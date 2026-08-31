import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {ContentType} from "@/api/schemas/common";
import {ReactionType} from "@/api/schemas/reaction";
import {deleteComment} from "@/services/data/useCommentData";
import {reactionService} from "./reactionService";

export const repliedCommentService = (comment) => {
    const user = getSignedUserElseThrow();

    const handleDeleteComment = () => deleteComment(comment.id);

    const handleReaction = reactionService(comment.id);

    const handleLikeToggle = () => {
        handleReaction(ContentType.COMMENT, ReactionType.LIKE);
    };

    return { user, handleDeleteComment, handleLikeToggle };
};

export default repliedCommentService;
