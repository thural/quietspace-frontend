import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {editPost, getPostByIdFn} from "@/services/data/usePostData";
import {StringUtils} from "@/modules/utils/string";
import {emit, EVENT} from "@/core/EventBus";

export const editPostFormService = (postId) => {
    const editedPost = getPostByIdFn(postId);
    if (editedPost === undefined) throw new Error("editedPost is undefined");

    const pollData = editedPost.poll ? {
        options: editedPost.poll.options.map(option => option.label),
        dueDate: editedPost.poll.dueDate
    } : null;

    const requestBody = {
        title: editedPost.title,
        text: editedPost.text,
        userId: editedPost.userId,
        poll: pollData,
    };

    let postData = requestBody;

    const handleSubmit = async (event) => {
        event.preventDefault();
        await editPost(postData, postId);
        emit(EVENT.FORM_CLOSED, { formType: 'editPost' });
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        postData = { ...postData, [name]: value };
    };

const signedUser = getSignedUserElseThrow();
const avatarPlaceholder = StringUtils.toUpperFirstChar(signedUser.username);

    return {
        postData,
        editCurrentPost: (data) => editPost(data, postId),
        handleSubmit,
        handleChange,
        signedUser,
        avatarPlaceholder
    };
};

export default editPostFormService;
