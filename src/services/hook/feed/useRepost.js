import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {deletePost} from "@/services/data/usePostData";
import useNavigation from "../shared/useNavigation";

export const useRepost = (repost) => {
    const signedUser = getSignedUserElseThrow();
    const { navigatePath } = useNavigation();
    const repostId = repost.id;

    const isMutable = signedUser?.role.toUpperCase() === "ADMIN" || repost?.userId === signedUser?.id;

    const handleDeletePost = async (e) => {
        e && e.stopPropagation();
        await deletePost(repostId);
    }

    let isOverlayOpen = false;
    const toggleEditForm = (e) => {
        e && e.stopPropagation();
        isOverlayOpen = !isOverlayOpen;
    };

    const handleNavigation = (e) => {
        e && e.stopPropagation();
        navigatePath(`/feed/${repost.parentId}`);
    }

    return {
        handleNavigation,
        toggleEditForm,
        handleDeletePost,
        isMutable
    }
};

export default useRepost;
