import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {postComment} from "@/services/data/useCommentData";
import {StringUtils} from "@/modules/utils/string";
import {TypeUtils} from "@/modules/utils/type";
import {emit, EVENT} from "@/core/EventBus";

export const createCommentFormService = (postItem) => {
    const signedUser = getSignedUserElseThrow();
    let initState;

    if (TypeUtils.isComment(postItem)) {
        initState = { postId: postItem.postId, parentId: postItem.id, userId: signedUser.id, text: '' };
    } else {
        initState = { postId: postItem.id, userId: signedUser.id, text: '' };
    }

    let commentData = initState;

    const handleChange = (inputText) => {
        commentData = { ...commentData, text: inputText };
    };

    const addComment = (commentData) => postComment(commentData);
    const handleSubmit = async () => {
        await addComment(commentData);
        emit(EVENT.FORM_CLOSED, { formType: 'createComment' });
    };

const userAvatarPlaceholder = StringUtils.toUpperFirstChar(signedUser.username);
const authorAvatarPlaceholder = StringUtils.toUpperFirstChar(postItem.username);
    const inputValue = commentData.text;

    return {
        inputValue,
        addComment,
        commentData,
        handleChange,
        handleSubmit,
        userId: signedUser.id,
        authorId: postItem.userId,
        userAvatarPlaceholder,
        authorAvatarPlaceholder,
    };
};

export default createCommentFormService;
