import { PostCard } from "../../../post/presentation/components/post";
import { Comment } from "../../../comment/presentation/components";
import { INewFeed } from "../interfaces/componentInterfaces";

// Define types locally to avoid import issues
interface PostResponse {
    id: string;
    content: string;
    authorId: string;
    authorName: string;
    createdAt: string;
}

interface CommentResponse {
    id: string;
    content: string;
    postId: string;
    authorId: string;
    authorName: string;
    createdAt: string;
}

interface FeedItem {
    type: 'post' | 'comment';
    data: PostResponse | CommentResponse;
}

/**
 * Props for the NewFeed component.
 * 
 * @interface NewFeedProps
 * @extends INewFeed
 */
interface NewFeedProps extends INewFeed {
    // Additional props can be added here if needed
}

/**
 * NewFeed component.
 * 
 * This component renders a feed using new post and comment features.
 * It demonstrates clean separation of concerns and how features work together.
 * The component implements the INewFeed interface for consistent behavior
 * across the application. It supports different layout options and loading states.
 * 
 * @param {NewFeedProps} props - The component props.
 * @returns {JSX.Element} - The rendered NewFeed component.
 */
const NewFeed: React.FC<NewFeedProps> = ({
    items,
    onLoadMore,
    layout = 'default',
    showLoading = false,
    className
}) => {
    return (
        <div className={`new-feed ${className || ''}`}>
            <h2>Feed (New Architecture)</h2>
            <div className="feed-items">
                {items.map((item, index) => (
                    <div key={item.data.id} className="feed-item">
                        {item.type === 'post' ? (
                            <PostCard post={item.data as PostResponse} />
                        ) : (
                            <Comment comment={item.data as CommentResponse} />
                        )}
                    </div>
                ))}
            </div>

            {onLoadMore && (
                <button
                    onClick={onLoadMore}
                    className="load-more-btn"
                    disabled={showLoading}
                >
                    {showLoading ? 'Loading...' : 'Load More'}
                </button>
            )}
        </div>
    );
};

export default NewFeed;
