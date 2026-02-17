import { ResId } from "@/shared/api/models/commonNative";
import { useSavePost } from "@features/feed/data";
import { ConsumerFn } from "@/shared/types/genericTypes";
import { IPostMenu } from "../../interfaces/componentInterfaces";
import Clickable from "@/shared/Clickable";
import Conditional from "@/shared/Conditional";
import ListMenu from "@/shared/ListMenu";
import { PiDotsThreeVertical } from "react-icons/pi";

/**
 * Props for the PostMenu component.
 * 
 * @interface PostMenuProps
 * @extends IPostMenu
 */
interface PostMenuProps extends IPostMenu {
    postId: ResId;
}

/**
 * PostMenu component.
 * 
 * This component renders a menu for interacting with a post. It provides options to edit,
 * delete, save, or report the post based on its state (mutable or repost). The available
 * actions are conditionally displayed depending on the provided props.
 * 
 * @param {PostMenuProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostMenu component.
 */
const PostMenu: React.FC<PostMenuProps> = ({
    postId,
    handleDeletePost,
    toggleEditForm,
    isMutable = false,
    isRepost = false,
    handleSavePost,
    handleReportPost,
    className
}) => {
    const savePost = useSavePost();

    const handleLocalSavePost = () => {
        if (handleSavePost) {
            handleSavePost();
        }
    };

    const handleLocalReportPost = () => {
        if (handleReportPost) {
            // TODO: handle report post
            console.log('Report post functionality not yet implemented');
        }
    };

    return (
        <ListMenu menuIcon={<PiDotsThreeVertical />} className={className}>
            <Conditional isEnabled={isMutable && !isRepost}>
                <Clickable handleClick={toggleEditForm} alt="edit post" text="edit" />
            </Conditional>
            <Conditional isEnabled={isMutable}>
                <Clickable handleClick={handleDeletePost} alt="remove post" text="remove" />
            </Conditional>
            <Conditional isEnabled={!isMutable}>
                <Clickable handleClick={handleLocalSavePost} alt="save post" text="save" />
                <Clickable handleClick={handleLocalReportPost} alt="report post" text="report" />
            </Conditional>
        </ListMenu>
    );
}

export default PostMenu;