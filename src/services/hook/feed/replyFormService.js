import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {postComment} from "@/services/data/useCommentData";

export const replyFormService = (postId, parentId, toggleView) => {
    const user = getSignedUserElseThrow();

    let commentInput = {
        postId: postId,
        userId: user?.id,
        parentId: parentId,
        text: ''
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Escape') toggleView(false);
    };

    const handleEmojiInput = (eventValue) => {
        commentInput = { ...commentInput, text: eventValue };
    };

    const setCommentData = (updater) => {
        if (typeof updater === 'function') {
            commentInput = updater(commentInput);
        } else {
            commentInput = updater;
        }
    };

    const handleSubmit = () => {
        postComment(commentInput);
    };

    return {
        user,
        commentInput,
        setCommentData,
        handleKeyDown,
        handleEmojiInput,
        handleSubmit,
    };
};

export default replyFormService;
