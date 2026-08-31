import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {ContentType} from "@/api/schemas/common";
import {ReactionType} from "@/api/schemas/reaction";
import {deleteComment} from "@/services/data/useCommentData";
import {reactionService} from "@/services/hook/feed/reactionService";

export const commentService = (comment) => {
    const user = getSignedUserElseThrow();
    const handleReaction = reactionService(comment.id);

    const handleLikeToggle = () => {
        handleReaction(ContentType.COMMENT, ReactionType.LIKE);
    };

    const handleDeleteComment = () => {
        deleteComment(comment.id);
    };

    const isLiked = comment.userReaction?.reactionType === ReactionType.LIKE;
    const isOwner = comment.userId === user.id;

    return {
        user,
        isOwner,
        handleDeleteComment,
        handleLikeToggle,
        isLiked,
    };
};

export default commentService;
