import { PostResponse } from "@/features/feed/data/models/post";
import FlexStyled from "@shared/ui/components/layout/FlexStyled/FlexStyled";
import Conditional from "@shared/ui/components/utility/Conditional/Conditional";
import Typography from "@shared/ui/components/utility/Typography/Typography";
import { ConsumerFn } from "@/shared/types/genericTypes";
import { IPostContent } from "../../interfaces/componentInterfaces";
import PollBox from "../poll/Poll";
import PhotoDisplay from "@/shared/ui/components/utility/PhotoDisplay/PhotoDisplay";

/**
 * Props for the PostContent component.
 * 
 * @interface PostContentProps
 * @property {ConsumerFn} handleContentClick - Function to handle clicks on the post content.
 * @property {PostResponse} post - The post data object containing the post's content and metadata.
 */
interface PostContentProps extends IPostContent {
    handleContentClick: ConsumerFn;
    post: PostResponse;
}

/**
 * PostContent component.
 * 
 * This component displays the content of a post, including the text, any associated photos,
 * and polls. It triggers a specified function when content is clicked. Conditional rendering
 * is used to display photo and poll only if they exist in the post data.
 * 
 * @param {PostContentProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostContent component.
 */
const PostContent: React.FC<PostContentProps> = ({
    handleContentClick,
    post,
    showFullContent = false,
    maxLength = 300,
    className
}) => {
    return (
        <FlexStyled className={className}>
            <Typography style={{ margin: "1rem 0" }}>
                {showFullContent ? post.text : (post.text?.length > maxLength ? post.text.substring(0, maxLength) + '...' : post.text)}
            </Typography>
            <Conditional isEnabled={!!post.photo}>
                <PhotoDisplay photoResponse={post.photo} />
            </Conditional>
            <Conditional isEnabled={!!post.poll}>
                <PollBox postId={post.id} pollData={post.poll} />
            </Conditional>
        </FlexStyled>
    );
};

export default PostContent;