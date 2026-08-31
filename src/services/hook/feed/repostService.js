import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {deletePost} from "@/services/data/usePostData";
import { navigatePath } from "../shared/navigationService.js";

export const repostService = (repost) => {
    const signedUser = getSignedUserElseThrow();
    const repostId = repost.id;

    const isMutable = signedUser?.role.toUpperCase() === "ADMIN" || repost?.userId === signedUser?.id;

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
