import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {deletePost} from "@/services/data/usePostData";
import { RouterService } from "@/modules/router/index.js";
import {canMutate} from "@/constants/roles";

export const repostService = (repost) => {
    const signedUser = getSignedUserElseThrow();
    const repostId = repost.id;

    const isMutable = canMutate(signedUser, repost);

    const handleDeletePost = async () => {
        await deletePost(repostId);
    }

    const handleNavigation = () => {
        RouterService.navigatePath(`/feed/${repost.parentId}`);
    }

    return {
        handleNavigation,
        handleDeletePost,
        isMutable
    }
};

export default repostService;
