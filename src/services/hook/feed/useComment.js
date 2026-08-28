import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {ContentType} from "@/api/schemas/common";
import {ReactionType} from "@/api/schemas/reaction";
import {deleteComment} from "@/services/data/useCommentData";
import {useReaction} from "@/services/hook/feed/useReaction";

export const useComment = (comment) => {
    const user = getSignedUserElseThrow();
    const handleReaction = useReaction(comment.id);

    const handleLikeToggle = (event) => {
        event.preventDefault();
        handleReaction(ContentType.COMMENT, ReactionType.LIKE);
    };

    const handleDeleteComment = () => {
        deleteComment(comment.id);
    };

    let commentFormView = false;

    const toggleCommentForm = (e) => {
        e.stopPropagation();
        commentFormView = !commentFormView;
    };

    const isLiked = comment.userReaction?.reactionType === ReactionType.LIKE;
    const isOwner = comment.userId === user.id;

    const appliedStyle = isOwner ? {
        borderRadius: '1rem 0rem 1rem 1rem',
        marginLeft: 'auto'
    } : {};

    return {
        user,
        isOwner,
        appliedStyle,
        commentFormView,
        toggleCommentForm,
        handleDeleteComment,
        handleLikeToggle,
        isLiked,
    };
};

export default useComment;
