import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {createRepost} from "@/services/data/usePostData";
import {toUpperFirstChar} from "@/utils/stringUtils";

export const createRepostFormService = (toggleForm, post) => {
    const signedUser = getSignedUserElseThrow();

    let repostData = { text: "", postId: post.id };

    const handleChange = (event) => {
        const { name, value } = event.target;
        repostData = { ...repostData, [name]: value };
    };

    const addRepost = (repostData) => createRepost(repostData, toggleForm);
    const handleSubmit = () => {
        addRepost(repostData);
    };

    const avatarPlaceholder = toUpperFirstChar(signedUser?.username);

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
