import { UserResponse } from "@/api/schemas/inferred/user";
import { useFollowUser, useUnfollowUser } from "@/services/data/useUserData";
import LightButton from "@components/shared/buttons/LightButton";
import React from "react";
import { GenericWrapper } from "@/types/sharedComponentTypes";

interface FollowToggleProps extends GenericWrapper {
    user: UserResponse
    Button?: React.ComponentType
}

const FollowToggle: React.FC<FollowToggleProps> = ({ user, Button = LightButton, ...props }) => {

    const followStatus = user.isFollowing ? "unfollow" : "follow";
    const followUser = useFollowUser(user.id);
    const unfollowUser = useUnfollowUser(user.id);

    const handleFollowToggle = (event: React.MouseEvent) => {
        event.stopPropagation();
        event.preventDefault();
        if (user.isFollowing) {
            unfollowUser.mutate(user.id);
        } else {
            followUser.mutate(user.id);
        }
    }


    return (
        <Button name={followStatus} onClick={handleFollowToggle} {...props} />
    )
};

export default FollowToggle