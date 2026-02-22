import { ReactionRequest } from "@/features/feed/data/models/reaction";
import { ConsumerFn } from "@/shared/types/genericTypes";
import { IReactionGroup } from "../../interfaces/componentInterfaces";
import FlexStyled from "@/shared/FlexStyled";
import LikeToggle from "./LikeToggle";
import DislikeToggle from "./DislikeToggle";

interface ReactionGroupProps extends IReactionGroup {
    userReaction: ReactionRequest;
    handleLike: ConsumerFn;
    handleDislike: ConsumerFn;
}

const ReactionGroup: React.FC<ReactionGroupProps> = ({
    userReaction,
    handleLike,
    handleDislike,
    layout = 'horizontal',
    className
}) => (
    <FlexStyled className={className}>
        <LikeToggle userReaction={userReaction} handleLike={handleLike} />
        <DislikeToggle userReaction={userReaction} handleDislike={handleDislike} />
    </FlexStyled>
);

export default ReactionGroup;
