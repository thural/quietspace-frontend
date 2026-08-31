import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {deletePost} from "@/services/data/usePostData";
import { navigatePath } from "../shared/navigationService.js";
import {canMutate} from "@/constants/roles";

export const repostService = (repost) => {
    const signedUser = getSignedUserElseThrow();
    const repostId = repost.id;

    const isMutable = canMutate(signedUser, repost);

    const handleDeletePost = async () => {
        await deletePost(repostId);
    }

    const handleNavigation = () => {
        navigatePath(`/feed/${repost.parentId}`);
    }

    return {
        handleNavigation,
        handleDeletePost,
        isMutable
    }
};

export default repostService;
