import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {ContentType} from "@/api/schemas/common";
import {ReactionType} from "@/api/schemas/reaction";
import {deleteComment} from "@/services/data/useCommentData";
import {useReaction} from "./useReaction";

export const useRepliedComment = (comment) => {
    const user = getSignedUserElseThrow();

    const handleDeleteComment = () => deleteComment(comment.id);

    const handleReaction = useReaction(comment.id);

    const handleLikeToggle = (event) => {
        event.preventDefault();
        handleReaction(ContentType.COMMENT, ReactionType.LIKE);
    };

    return { user, handleDeleteComment, handleLikeToggle };
};

export default useRepliedComment;
