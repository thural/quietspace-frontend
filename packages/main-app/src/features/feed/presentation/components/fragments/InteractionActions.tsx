import CommentToggle from "./CommentToggle";
import ShareMenu from "./ShareMenu";
import { ConsumerFn } from "@/shared/types/genericTypes";
import { IInteractionActions } from "../../interfaces/componentInterfaces";
import FlexStyled from "@/shared/FlexStyled";

interface InteractionActionsProps extends IInteractionActions {
    hasCommented: boolean;
    toggleCommentForm: ConsumerFn;
    toggleShareForm: ConsumerFn;
    toggleRepostForm: ConsumerFn;
}

const InteractionActions: React.FC<InteractionActionsProps> = ({
    hasCommented,
    toggleCommentForm,
    toggleShareForm,
    toggleRepostForm,
    layout = 'horizontal',
    className
}) => (
    <FlexStyled className={className}>
        <CommentToggle hasCommented={hasCommented} toggleForm={toggleCommentForm} />
        <ShareMenu handleShareClick={toggleShareForm} handleRepostClick={toggleRepostForm} />
    </FlexStyled>
);

export default InteractionActions;
