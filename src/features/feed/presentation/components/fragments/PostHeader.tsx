import { PostResponse } from "@/features/feed/data/models/post";
import { ConsumerFn } from "@/shared/types/genericTypes";
import { IPostHeader } from "../../interfaces/componentInterfaces";

/**
 * Props for the PostHeader component.
 * 
 * @interface PostHeadlineProps
 * @extends IPostHeader
 * @property {PostResponse} post - The post data object containing the post's details.
 */
interface PostHeadlineProps extends IPostHeader {
    post: PostResponse;
}

/**
 * PostHeader component.
 * 
 * This component displays the header of a post, including the user's card and the post's title.
 * It also allows additional elements to be passed as children, which will be displayed alongside
 * the header content. The header click event is propagated to prevent any parent handlers from 
 * executing.
 * 
 * @param {PostHeadlineProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostHeader component.
 */
const PostHeader = ({
    post,
    children,
    showTimestamp = true,
    showMenu = true,
    className
}) => {
    const author = {
        id: post.userId,
        name: post.author?.name || 'Unknown User',
        avatar: post.author?.avatar,
        username: post.author?.username,
        isVerified: post.author?.isVerified || false
    };

    const handleAuthorClick = () => {
        if (post.userId) {
            // Handle author click logic here
            console.log('Author clicked:', post.userId);
        }
    };

    const handlePostMenu = () => {
        if (post.id) {
            // Handle post menu logic here
            console.log('Post menu clicked:', post.id);
        }
    };

    return (
        <div onClick={(e: MouseEvent) => e.stopPropagation()} className={className}>
            <div onClick={handleAuthorClick}>
                {author.avatar && <img src={author.avatar} alt={author.name} style={{ width: 32, height: 32, borderRadius: '50%' }} />}
                <div>
                    <div>{author.name}</div>
                    {showTimestamp && post.createdAt && (
                        <div>{new Date(post.createdAt).toLocaleDateString()}</div>
                    )}
                </div>
            </div>
            {showMenu && (
                <button onClick={handlePostMenu} aria-label="Post menu">
                    ⋮
                </button>
            )}
            {children}
        </div>
    );
};

export default PostHeader;