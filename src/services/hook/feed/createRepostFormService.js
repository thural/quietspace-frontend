import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {createRepost} from "@/services/data/usePostData";
import {StringUtils} from "@/modules/utils/string";
import {emit, EVENT} from "@/core/EventBus";

export const createRepostFormService = (post) => {
    const signedUser = getSignedUserElseThrow();

    let repostData = { text: "", postId: post.id };

    const handleChange = (event) => {
        const { name, value } = event.target;
        repostData = { ...repostData, [name]: value };
    };

    const addRepost = (repostData) => createRepost(repostData);
    const handleSubmit = async () => {
        await addRepost(repostData);
        emit(EVENT.FORM_CLOSED, { formType: 'createRepost' });
    };

    const avatarPlaceholder = StringUtils.toUpperFirstChar(signedUser?.username);

    return {
        signedUser,
        avatarPlaceholder,
        repostData,
        addRepost,
        handleChange,
        handleSubmit,
    };
};

export default createRepostFormService;
